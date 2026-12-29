using Microsoft.EntityFrameworkCore;
using Pirnav.API.Models;
using Xunit;

namespace Pirnav.API.Tests;

public class SchemaAndMySqlGateTests
{
    [Fact]
    public void AppDbContext_GenerateCreateScript_ContainsExpectedTables()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseMySql(
                "Server=localhost;Port=3306;Database=u819242402_Website_perf;Uid=test;Pwd=test;",
                new MySqlServerVersion(new Version(8, 0, 36)))
            .Options;

        using var db = new AppDbContext(options);
        var ddl = db.Database.GenerateCreateScript();
        var schemaOut = Environment.GetEnvironmentVariable("PIRNAV_SCHEMA_OUT");
        if (!string.IsNullOrWhiteSpace(schemaOut))
        {
            File.WriteAllText(schemaOut, ddl);
        }

        var expectedTables = new[]
        {
            "AdminUsers", "ContactMessages", "Jobs", "JobApplications",
            "Services", "Interviews", "Managers", "Leads",
            "DemoRequests", "EmailOutbox", "DemoActivities",
            "InterviewFeedbacks", "ChatLogs"
        };

        foreach (var table in expectedTables)
        {
            Assert.Contains(table, ddl);
        }
    }

    [Fact(Skip = "BLOCKED: Isolated remote MySQL database (u819242402_Website_perf) not yet provisioned by server administrator.")]
    [Trait("Category", "RequiresMySql")]
    public void RealMySqlIntegration_BlockedUntilRemoteTestDbProvisioned()
    {
    }
}
