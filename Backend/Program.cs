
using FluentValidation;
using FluentValidation.AspNetCore;
using Amazon;
using Amazon.SecretsManager;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Pirnav.API.Middleware;
using Pirnav.API.Models;
using Pirnav.API.Services;
using Pirnav.API.Validation;
using System.Text;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// =======================
// AWS SECRETS MANAGER
// =======================

builder.Services.AddMemoryCache();

builder.Services.AddSingleton<IAmazonSecretsManager>(_ =>
    new AmazonSecretsManagerClient(
        RegionEndpoint.GetBySystemName("ap-south-2")
    ));

builder.Services.AddSingleton<AwsSecretService>();

// =======================
// DATABASE CONFIGURATION
// =======================

var rawConnectionString = builder.Configuration.GetConnectionString("DefaultConnection") ?? "";

var mysqlConnBuilder = new MySqlConnector.MySqlConnectionStringBuilder(rawConnectionString)
{
    ConnectionReset = true,
    ConnectionIdleTimeout = 60,
    ConnectionLifeTime = 300,
    Keepalive = 30,
};
var optimizedConnectionString = mysqlConnBuilder.ConnectionString;

ServerVersion cachedServerVersion;
if (builder.Configuration.GetValue("Testing:UseStaticServerVersion", false))
{
    cachedServerVersion = new MySqlServerVersion(new Version(8, 0, 36));
}
else
{
    try
    {
        cachedServerVersion = ServerVersion.AutoDetect(optimizedConnectionString);
    }
    catch
    {
        cachedServerVersion = new MySqlServerVersion(new Version(8, 0, 36));
    }
}

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(
        optimizedConnectionString,
        cachedServerVersion,
        mysqlOptions =>
        {
            mysqlOptions.EnableRetryOnFailure(
                maxRetryCount: 3,
                maxRetryDelay: TimeSpan.FromSeconds(5),
                errorNumbersToAdd: null);
            mysqlOptions.CommandTimeout(30);
        }
    ));

// =======================
// CORS CONFIGURATION
// =======================

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy
            .SetIsOriginAllowed(_ => true)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

// =======================
// JWT AUTHENTICATION
// =======================

var jwtSettings = builder.Configuration.GetSection("JwtSettings");

var key = Encoding.ASCII.GetBytes(jwtSettings["Key"]!);

builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme =
            JwtBearerDefaults.AuthenticationScheme;

        options.DefaultChallengeScheme =
            JwtBearerDefaults.AuthenticationScheme;
    })
    .AddJwtBearer(options =>
    {
        options.RequireHttpsMetadata = false;
        options.SaveToken = true;

        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateIssuerSigningKey = true,
                ValidateLifetime = true,

                ValidIssuer = jwtSettings["Issuer"],
                ValidAudience = jwtSettings["Audience"],

                IssuerSigningKey =
                    new SymmetricSecurityKey(key)
            };
    });

builder.Services.AddAuthorization();

// =======================
// RATE LIMITING
// =======================

builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("chatLimiter", opt =>
    {
        opt.PermitLimit = 20;
        opt.Window = TimeSpan.FromMinutes(1);
        opt.QueueProcessingOrder =
            QueueProcessingOrder.OldestFirst;
        opt.QueueLimit = 2;
    });

    // Public forms that send email are limited per visitor IP
    options.AddPolicy("jobApplyLimiter", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromHours(1),
                QueueLimit = 0
            }));

    options.AddPolicy("contactLimiter", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromHours(1),
                QueueLimit = 0
            }));

    options.AddPolicy("demoLimiter", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromHours(1),
                QueueLimit = 0
            }));

    options.RejectionStatusCode = 429;
});

// =======================
// CONTROLLERS + VALIDATION
// =======================

builder.Services.AddControllers();

builder.Services.AddFluentValidationAutoValidation();

builder.Services.AddValidatorsFromAssemblyContaining<AdminRegisterValidator>();

builder.Services.AddValidatorsFromAssemblyContaining<ContactValidator>();

// =======================
// SERVICES
// =======================

builder.Services.AddScoped<ChatService>();

builder.Services.AddSingleton<FakeEmailCapture>();
if (builder.Environment.IsEnvironment("Testing"))
{
    builder.Services.AddScoped<IEmailService, NoOpEmailService>();
}
else
{
    builder.Services.AddScoped<IEmailService, EmailService>();
}

if (!builder.Environment.IsDevelopment() && !builder.Environment.IsEnvironment("Testing"))
{
    builder.Services.AddHostedService<DemoEmailOutboxWorker>();
}

builder.Services.AddScoped<DemoService>();

builder.Services.AddSingleton<OutboundEmailGuard>();

// Use the real visitor IP behind nginx / ngrok (needed for per-IP rate limits)
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders =
        ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.ForwardLimit = 1;
    options.KnownNetworks.Clear();
    options.KnownProxies.Clear();
});

builder.Services.AddScoped<JobApplicationService>();

builder.Services.AddScoped<FileUploadService>();

builder.Services.AddScoped<AuthService>();

if (builder.Environment.IsDevelopment() || builder.Environment.IsEnvironment("Testing"))
{
    builder.Services.AddScoped<IEmsService, NoOpEmsService>();
}
else
{
    builder.Services.AddHttpClient<IEmsService, EmsService>(client =>
    {
        var baseUrl = builder.Configuration["EmsSettings:BaseUrl"];
        if (!string.IsNullOrWhiteSpace(baseUrl))
        {
            client.BaseAddress = new Uri(baseUrl);
        }
    });
}

// =======================
// API VALIDATION RESPONSE
// =======================

builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    options.InvalidModelStateResponseFactory = context =>
    {
        var errors = context.ModelState
            .Where(x => x.Value.Errors.Count > 0)
            .ToDictionary(
                kvp => kvp.Key.ToLower(),
                kvp => kvp.Value.Errors.First().ErrorMessage
            );

        return new BadRequestObjectResult(new
        {
            success = false,
            errors
        });
    };
});

// =======================
// SWAGGER + JWT SUPPORT
// =======================

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Pirnav API",
        Version = "v1"
    });

    options.AddSecurityDefinition("Bearer",
        new OpenApiSecurityScheme
        {
            Name = "Authorization",
            Type = SecuritySchemeType.Http,
            Scheme = "bearer",
            BearerFormat = "JWT",
            In = ParameterLocation.Header,
            Description = "Enter JWT Token: Bearer {your_token}"
        });

    options.AddSecurityRequirement(
        new OpenApiSecurityRequirement
        {
            {
                new OpenApiSecurityScheme
                {
                    Reference = new OpenApiReference
                    {
                        Type = ReferenceType.SecurityScheme,
                        Id = "Bearer"
                    }
                },
                Array.Empty<string>()
            }
        });
});

// =======================
// BUILD APP
// =======================

var app = builder.Build();

// =======================
// MIDDLEWARE PIPELINE
// =======================

app.UseForwardedHeaders();

app.UseSwagger();

app.UseSwaggerUI();

if (builder.Configuration.GetValue("App:UseHttpsRedirection", false))
{
    app.UseHttpsRedirection();
}

app.UseCors("AllowAll");

app.Use(async (context, next) =>
{
    if (context.Request.Path.StartsWithSegments("/resumes", StringComparison.OrdinalIgnoreCase))
    {
        context.Response.StatusCode = StatusCodes.Status404NotFound;
        return;
    }

    await next();
});

app.UseStaticFiles();

app.UseRateLimiter();

app.UseMiddleware<ExceptionMiddleware>();

app.UseAuthentication();

app.UseAuthorization();

app.MapGet("/", () => Results.Redirect("/swagger"));

app.MapGet("/health/live", () => Results.Ok(new { status = "healthy" }))
    .AllowAnonymous();

app.MapControllers();

if (!builder.Environment.IsDevelopment() &&
    !builder.Environment.IsEnvironment("Testing") &&
    !builder.Configuration.GetValue("Testing:SkipStartupDdl", false))
{
    EnsureJobsSchemaColumns(app.Services, app.Logger);
    EnsureFeedbackSchemaColumns(app.Services, app.Logger);
}

app.Run();

static void EnsureJobsSchemaColumns(IServiceProvider services, ILogger logger)
{
    try
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        var conn = db.Database.GetDbConnection();
        if (conn.State != System.Data.ConnectionState.Open)
        {
            conn.Open();
        }

        static bool ColumnExists(System.Data.Common.DbConnection connection, string columnName)
        {
            using var checkCmd = connection.CreateCommand();
            checkCmd.CommandText = @"
                SELECT COUNT(*)
                FROM INFORMATION_SCHEMA.COLUMNS
                WHERE TABLE_SCHEMA = DATABASE()
                  AND TABLE_NAME = 'Jobs'
                  AND COLUMN_NAME = @col;";
            var param = checkCmd.CreateParameter();
            param.ParameterName = "@col";
            param.Value = columnName;
            checkCmd.Parameters.Add(param);
            return Convert.ToInt32(checkCmd.ExecuteScalar()) > 0;
        }

        if (!ColumnExists(conn, "Department"))
        {
            using var alterDept = conn.CreateCommand();
            alterDept.CommandText = "ALTER TABLE Jobs ADD COLUMN Department VARCHAR(150) NULL;";
            alterDept.ExecuteNonQuery();
            logger.LogInformation("Added Department column to Jobs table.");
        }

        if (!ColumnExists(conn, "ApplicationDeadline"))
        {
            using var alterDeadline = conn.CreateCommand();
            alterDeadline.CommandText = "ALTER TABLE Jobs ADD COLUMN ApplicationDeadline DATETIME NULL;";
            alterDeadline.ExecuteNonQuery();
            logger.LogInformation("Added ApplicationDeadline column to Jobs table.");
        }
    }
    catch (Exception ex)
    {
        logger.LogWarning(ex, "Could not auto-verify optional Jobs columns at startup.");
    }
}

static void EnsureFeedbackSchemaColumns(IServiceProvider services, ILogger logger)
{
    try
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        var conn = db.Database.GetDbConnection();
        if (conn.State != System.Data.ConnectionState.Open)
        {
            conn.Open();
        }

        static bool ColumnExists(System.Data.Common.DbConnection connection, string columnName)
        {
            using var checkCmd = connection.CreateCommand();
            checkCmd.CommandText = @"
                SELECT COUNT(*)
                FROM INFORMATION_SCHEMA.COLUMNS
                WHERE TABLE_SCHEMA = DATABASE()
                  AND TABLE_NAME = 'InterviewFeedbacks'
                  AND COLUMN_NAME = @col;";
            var param = checkCmd.CreateParameter();
            param.ParameterName = "@col";
            param.Value = columnName;
            checkCmd.Parameters.Add(param);
            return Convert.ToInt32(checkCmd.ExecuteScalar()) > 0;
        }

        var optionalColumns = new (string Name, string Definition)[]
        {
            ("OverallScore", "DECIMAL(3,1) NULL"),
            ("TechnicalRating", "DECIMAL(3,1) NULL"),
            ("ProblemSolvingRating", "DECIMAL(3,1) NULL"),
            ("CommunicationRating", "DECIMAL(3,1) NULL"),
            ("CulturalFitRating", "DECIMAL(3,1) NULL"),
            ("InterviewStage", "VARCHAR(150) NULL"),
            ("KeyStrengths", "TEXT NULL"),
            ("AreasForImprovement", "TEXT NULL"),
            ("Recommendation", "VARCHAR(80) NULL"),
            ("IsDraft", "TINYINT(1) NOT NULL DEFAULT 0"),
        };

        foreach (var (colName, colDef) in optionalColumns)
        {
            if (!ColumnExists(conn, colName))
            {
                using var alterCmd = conn.CreateCommand();
                alterCmd.CommandText = $"ALTER TABLE InterviewFeedbacks ADD COLUMN {colName} {colDef};";
                alterCmd.ExecuteNonQuery();
                logger.LogInformation("Added {Column} column to InterviewFeedbacks table.", colName);
            }
        }

        using var adminColCheck = conn.CreateCommand();
        adminColCheck.CommandText = @"
            SELECT COUNT(*)
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE TABLE_SCHEMA = DATABASE()
              AND TABLE_NAME = 'AdminUsers'
              AND COLUMN_NAME = 'IsActive';";
        var hasAdminIsActive = Convert.ToInt32(adminColCheck.ExecuteScalar()) > 0;
        if (!hasAdminIsActive)
        {
            using var alterAdminCmd = conn.CreateCommand();
            alterAdminCmd.CommandText = "ALTER TABLE AdminUsers ADD COLUMN IsActive TINYINT(1) NOT NULL DEFAULT 1;";
            alterAdminCmd.ExecuteNonQuery();
            logger.LogInformation("Added IsActive column to AdminUsers table.");
        }
    }
    catch (Exception ex)
    {
        logger.LogWarning(ex, "Could not auto-verify optional InterviewFeedbacks columns at startup.");
    }
}

public partial class Program { }
