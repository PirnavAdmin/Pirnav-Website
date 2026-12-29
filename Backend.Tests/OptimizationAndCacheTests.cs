using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Pirnav.API.Tests;

public class OptimizationAndCacheTests : IClassFixture<PirnavTestWebAppFactory>
{
    private readonly PirnavTestWebAppFactory _factory;

    public OptimizationAndCacheTests(PirnavTestWebAppFactory factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task PublicJobsAndDemoProducts_Return200WithValidContracts()
    {
        using var client = _factory.CreateClient();

        var jobsRes = await client.GetAsync("/api/Jobs/public");
        Assert.Equal(HttpStatusCode.OK, jobsRes.StatusCode);
        var jobsJson = await jobsRes.Content.ReadAsStringAsync();
        Assert.Contains("jobTitle", jobsJson);

        var jobItemRes = await client.GetAsync("/api/Jobs/public/1");
        Assert.Equal(HttpStatusCode.OK, jobItemRes.StatusCode);

        var demoRes = await client.GetAsync("/api/Demo/products");
        Assert.Equal(HttpStatusCode.OK, demoRes.StatusCode);

        var healthRes = await client.GetAsync("/health/live");
        Assert.Equal(HttpStatusCode.OK, healthRes.StatusCode);
        var healthJson = await healthRes.Content.ReadAsStringAsync();
        Assert.Contains("healthy", healthJson);
    }

    [Fact]
    public async Task PublicJobsCache_InvalidatesOnJobUpdate()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        // Prime cache
        var firstList = await client.GetStringAsync("/api/Jobs/public");
        Assert.Contains("Synthetic Engineer", firstList);

        // Update job 1
        var updateRes = await client.PutAsJsonAsync("/api/Jobs/1", new
        {
            jobTitle = "Updated Synthetic Architect",
            department = "Architecture",
            workLocation = "Remote",
            jobType = "full-time",
            status = "open",
            experience = "5+ years",
            mandatorySkills = "C#, MySQL",
            jobDescription = "Updated synthetic test job"
        });
        Assert.Equal(HttpStatusCode.OK, updateRes.StatusCode);

        // Verify cache invalidated and fresh data returned
        var secondList = await client.GetStringAsync("/api/Jobs/public");
        Assert.Contains("Updated Synthetic Architect", secondList);
    }

    [Fact]
    public async Task JobApplicationsDashboard_ReturnsSingleQueryAggregates()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        var res = await client.GetAsync("/api/JobApplications/dashboard");
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);

        using var doc = JsonDocument.Parse(await res.Content.ReadAsStringAsync());
        Assert.Equal(1, doc.RootElement.GetProperty("total").GetInt32());
        Assert.Equal(1, doc.RootElement.GetProperty("pending").GetInt32());
    }

    [Fact]
    public async Task LeadExport_ReturnsValidCsvFormat_ForSuperAdmin()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("SuperAdmin"));

        var res = await client.GetAsync("/api/Lead/export");
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        Assert.Equal("text/csv", res.Content.Headers.ContentType?.MediaType);
        var csv = await res.Content.ReadAsStringAsync();
        Assert.StartsWith("Name,Email,Requirement,CreatedAt\n", csv);
    }

    [Fact]
    public async Task PublicJobsCache_DoesNotBreakOn404Delete_AndInvalidatesOnCreate()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        // Prime cache
        await client.GetAsync("/api/Jobs/public");

        // Nonexistent delete returns 404 without throwing
        var delMissing = await client.DeleteAsync("/api/Jobs/999999");
        Assert.Equal(HttpStatusCode.NotFound, delMissing.StatusCode);

        // Create new open job invalidates list cache
        var createRes = await client.PostAsJsonAsync("/api/Jobs", new
        {
            jobTitle = "Phase08 Cache Verify Job",
            department = "QA",
            workLocation = "Remote",
            jobType = "full-time",
            status = "open",
            experience = "2+ years",
            mandatorySkills = "xUnit",
            jobDescription = "Cache invalidation verification"
        });
        Assert.Equal(HttpStatusCode.OK, createRes.StatusCode);

        var listAfterCreate = await client.GetStringAsync("/api/Jobs/public");
        Assert.Contains("Phase08 Cache Verify Job", listAfterCreate);
    }

    [Fact]
    public async Task PublicJobsCache_HandlesConcurrentReadsAndWrites_WithoutErrors()
    {
        using var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        var tasks = new List<Task<HttpResponseMessage>>();
        for (int i = 0; i < 8; i++)
        {
            tasks.Add(client.GetAsync("/api/Jobs/public"));
        }
        tasks.Add(client.PutAsJsonAsync("/api/Jobs/1", new
        {
            jobTitle = "Concurrent Safe Job",
            department = "Engineering",
            workLocation = "Remote",
            jobType = "full-time",
            status = "open",
            experience = "3+ years",
            mandatorySkills = "C#, MySQL",
            jobDescription = "Updated synthetic test job for concurrent cache validation"
        }));

        var responses = await Task.WhenAll(tasks);
        Assert.All(responses, r => Assert.Equal(HttpStatusCode.OK, r.StatusCode));
    }

    [Fact]
    public void DashboardGroupBy_GeneratesValidPomeloMySqlSql_AndHandlesAllStatuses()
    {
        var options = new Microsoft.EntityFrameworkCore.DbContextOptionsBuilder<Pirnav.API.Models.AppDbContext>()
            .UseMySql(
                "Server=localhost;Port=3306;Database=u819242402_Website_perf;Uid=test;Pwd=test;",
                new Microsoft.EntityFrameworkCore.MySqlServerVersion(new Version(8, 0, 36)))
            .Options;

        using var db = new Pirnav.API.Models.AppDbContext(options);
        var sql = Microsoft.EntityFrameworkCore.EntityFrameworkQueryableExtensions.ToQueryString(
            Microsoft.EntityFrameworkCore.EntityFrameworkQueryableExtensions.AsNoTracking(db.JobApplications)
                .Where(x => !x.IsDeleted)
                .GroupBy(x => x.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() }));

        Assert.Contains("GROUP BY", sql, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("COUNT(*)", sql, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("`JobApplications`", sql);
    }

    [Fact]
    public async Task JobApplicationsDashboard_HandlesEmptyAndAllStatusesEquivalently()
    {
        using var isolatedFactory = new PirnavTestWebAppFactory();
        using var client = isolatedFactory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", PirnavTestWebAppFactory.CreateJwt("Admin"));

        using (var scope = isolatedFactory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<Pirnav.API.Models.AppDbContext>();
            db.JobApplications.RemoveRange(db.JobApplications);
            await db.SaveChangesAsync();
        }

        var emptyRes = await client.GetAsync("/api/JobApplications/dashboard");
        Assert.Equal(HttpStatusCode.OK, emptyRes.StatusCode);
        using (var doc = JsonDocument.Parse(await emptyRes.Content.ReadAsStringAsync()))
        {
            Assert.Equal(0, doc.RootElement.GetProperty("total").GetInt32());
            Assert.Equal(0, doc.RootElement.GetProperty("pending").GetInt32());
        }

        using (var scope = isolatedFactory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<Pirnav.API.Models.AppDbContext>();
            var statuses = new[] { "Pending", "Reviewed", "Shortlisted", "Rejected", "Selected", "Withdrawn" };
            int idx = 100;
            foreach (var st in statuses)
            {
                db.JobApplications.Add(new Pirnav.API.Models.JobApplication
                {
                    Id = idx++,
                    JobId = 1,
                    Name = "Cand " + st,
                    Email = st.ToLowerInvariant() + "@example.test",
                    Status = st,
                    AppliedDate = DateTime.UtcNow
                });
            }
            await db.SaveChangesAsync();
        }

        var fullRes = await client.GetAsync("/api/JobApplications/dashboard");
        Assert.Equal(HttpStatusCode.OK, fullRes.StatusCode);
        using (var doc = JsonDocument.Parse(await fullRes.Content.ReadAsStringAsync()))
        {
            Assert.Equal(6, doc.RootElement.GetProperty("total").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("pending").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("reviewed").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("shortlisted").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("rejected").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("selected").GetInt32());
        }
    }
}
