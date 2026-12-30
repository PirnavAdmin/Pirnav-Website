using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.IdentityModel.Tokens;
using Pirnav.API.Models;
using Xunit;

namespace Pirnav.API.Tests;

public class PirnavTestWebAppFactory : WebApplicationFactory<Program>, IDisposable
{
    public const string TestJwtKey = "PirnavTestSigningKey_Minimum32Chars_2026!";
    public string TempWebRoot { get; } = Path.Combine(Path.GetTempPath(), "pirnav-tests-" + Guid.NewGuid().ToString("N"));
    private readonly string _dbName = "pirnav-inmem-" + Guid.NewGuid().ToString("N");

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        Directory.CreateDirectory(Path.Combine(TempWebRoot, "resumes"));
        File.WriteAllBytes(Path.Combine(TempWebRoot, "resumes", "synthetic-resume.pdf"), Encoding.UTF8.GetBytes("%PDF-1.4 synthetic"));

        builder.UseEnvironment("Testing");
        builder.UseWebRoot(TempWebRoot);
        builder.UseSetting("ConnectionStrings:DefaultConnection", "Server=localhost;Port=3306;Database=pirnav_perf_test;Uid=test;Pwd=test;");
        builder.UseSetting("JwtSettings:Key", TestJwtKey);
        builder.UseSetting("JwtSettings:Issuer", "PirnavAPI");
        builder.UseSetting("JwtSettings:Audience", "PirnavClient");
        builder.UseSetting("JwtSettings:DurationInMinutes", "60");
        builder.UseSetting("Testing:UseStaticServerVersion", "true");
        builder.UseSetting("Testing:SkipStartupDdl", "true");
        builder.UseSetting("DemoEmailSettings:EnableOutboxDelivery", "false");
        builder.UseSetting("CareersEmailSettings:SendCandidateConfirmation", "false");
        builder.UseSetting("EmailSettings:SendAutoReplies", "false");

        builder.ConfigureServices(services =>
        {
            services.RemoveAll<DbContextOptions<AppDbContext>>();
            services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase(_dbName));

            using var sp = services.BuildServiceProvider();
            using var scope = sp.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            db.Database.EnsureCreated();

            if (!db.Jobs.Any())
            {
                db.Jobs.Add(new Job
                {
                    Id = 1,
                    JobTitle = "Synthetic Engineer",
                    Department = "Engineering",
                    WorkLocation = "Remote",
                    JobType = "full-time",
                    Status = "open",
                    Experience = "3+ years",
                    MandatorySkills = "C#, MySQL",
                    JobDescription = "Synthetic test job",
                    IsActive = true,
                    CreatedDate = DateTime.UtcNow
                });
                db.JobApplications.Add(new JobApplication
                {
                    Id = 1,
                    JobId = 1,
                    Name = "Synthetic Candidate",
                    Email = "candidate@example.test",
                    ResumePath = "/resumes/synthetic-resume.pdf",
                    Status = "Pending",
                    AppliedDate = DateTime.UtcNow
                });
                db.SaveChanges();
            }
        });
    }

    public static string CreateJwt(string role, bool expired = false)
    {
        var key = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(TestJwtKey));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var now = DateTime.UtcNow;
        var token = new JwtSecurityToken(
            issuer: "PirnavAPI",
            audience: "PirnavClient",
            claims: new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "999"),
                new Claim(ClaimTypes.Name, "synthetic@example.test"),
                new Claim(ClaimTypes.Role, role)
            },
            notBefore: expired ? now.AddHours(-2) : now.AddMinutes(-1),
            expires: expired ? now.AddHours(-1) : now.AddHours(1),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public new void Dispose()
    {
        base.Dispose();
        try { if (Directory.Exists(TempWebRoot)) Directory.Delete(TempWebRoot, true); } catch { }
    }
}

public class AuthorizationAndRoutingTests : IClassFixture<PirnavTestWebAppFactory>
{
    private readonly PirnavTestWebAppFactory _factory;

    public AuthorizationAndRoutingTests(PirnavTestWebAppFactory factory)
    {
        _factory = factory;
    }

    [Theory]
    [InlineData("/api/JobApplications/view/1")]
    [InlineData("/api/JobApplications/download/1")]
    [InlineData("/api/Interview/details/1")]
    public async Task ProtectedEndpoints_Return401_WhenUnauthenticated(string url)
    {
        using var client = _factory.CreateClient();
        var res = await client.GetAsync(url);
        Assert.Equal(HttpStatusCode.Unauthorized, res.StatusCode);
    }

    [Theory]
    [InlineData("/api/JobApplications/view/1")]
    [InlineData("/api/JobApplications/download/1")]
    public async Task ResumeEndpoints_Return401_OnInvalidOrExpiredJwt(string url)
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin", expired: true));
        var res = await client.GetAsync(url);
        Assert.Equal(HttpStatusCode.Unauthorized, res.StatusCode);
    }

    [Theory]
    [InlineData("/api/JobApplications/view/1")]
    [InlineData("/api/JobApplications/download/1")]
    public async Task ResumeEndpoints_Return403_ForNonAdminRole(string url)
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("User"));
        var res = await client.GetAsync(url);
        Assert.Equal(HttpStatusCode.Forbidden, res.StatusCode);
    }

    [Fact]
    public async Task ResumeEndpoints_Return200WithExpectedHeaders_ForAuthorizedAdmin()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        var viewRes = await client.GetAsync("/api/JobApplications/view/1");
        Assert.Equal(HttpStatusCode.OK, viewRes.StatusCode);
        Assert.Equal("application/pdf", viewRes.Content.Headers.ContentType?.MediaType);
        var viewText = await viewRes.Content.ReadAsStringAsync();
        Assert.Contains("%PDF-1.4 synthetic", viewText);

        var dlRes = await client.GetAsync("/api/JobApplications/download/1");
        Assert.Equal(HttpStatusCode.OK, dlRes.StatusCode);
        Assert.Equal("application/octet-stream", dlRes.Content.Headers.ContentType?.MediaType);
        Assert.NotNull(dlRes.Content.Headers.ContentDisposition);
    }

    [Fact]
    public async Task ResumeEndpoints_Return404_ForNonexistentId_AndStaticResumePathIsBlocked()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("SuperAdmin"));

        var missing = await client.GetAsync("/api/JobApplications/view/999999");
        Assert.Equal(HttpStatusCode.NotFound, missing.StatusCode);

        var staticRes = await client.GetAsync("/resumes/synthetic-resume.pdf");
        Assert.Equal(HttpStatusCode.NotFound, staticRes.StatusCode);
    }

    [Fact]
    public async Task InterviewDetailsByToken_Returns400_ForInvalidOrEmptyToken()
    {
        using var client = _factory.CreateClient();
        var res = await client.GetAsync("/api/Interview/details-by-token?token=");
        Assert.Equal(HttpStatusCode.BadRequest, res.StatusCode);
    }

    [Fact]
    public void DevelopmentStartup_AllowsConfiguredRemoteDatabase_WithRealEmailServiceAndNoOutboxWorker()
    {
        using var devFactory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
        {
            b.UseEnvironment("Development");
            b.UseSetting("Testing:UseStaticServerVersion", "true");
            b.UseSetting("ConnectionStrings:DefaultConnection", "Server=localhost;Port=3306;Database=u819242402_Website;Uid=x;Pwd=y;");
            b.UseSetting("JwtSettings:Key", PirnavTestWebAppFactory.TestJwtKey);
            b.UseSetting("JwtSettings:Issuer", "PirnavAPI");
            b.UseSetting("JwtSettings:Audience", "PirnavClient");
        });

        using var scope = devFactory.Services.CreateScope();
        var emailService = scope.ServiceProvider.GetRequiredService<Pirnav.API.Services.IEmailService>();
        var emsService = scope.ServiceProvider.GetRequiredService<IEmsService>();
        var hostedServices = scope.ServiceProvider.GetServices<Microsoft.Extensions.Hosting.IHostedService>();

        Assert.IsType<Pirnav.API.Services.EmailService>(emailService);
        Assert.IsType<NoOpEmsService>(emsService);
        Assert.DoesNotContain(hostedServices, s => s is Pirnav.API.Services.DemoEmailOutboxWorker);
    }
}
