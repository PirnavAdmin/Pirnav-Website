using System.Net;
using System.Text;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging.Abstractions;
using Pirnav.API.Models;
using Pirnav.API.Security;
using Pirnav.API.Services;
using Xunit;

namespace Pirnav.API.Tests;

public class SecurityAndIsolationTests
{
    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData("Server=localhost;Port=3306;Database=u819242402_Website;Uid=user;Pwd=SuperSecretPassword123;")]
    [InlineData("Server=localhost;Port=3306;Database=some_other_db;Uid=user;Pwd=SuperSecretPassword123;")]
    public void DatabaseIsolationGuard_RejectsUnsafeOrMissingConnections_WithoutLeakingSecrets(string? conn)
    {
        var ex = Assert.Throws<InvalidOperationException>(() =>
            DatabaseIsolationGuard.ValidateForNonProduction(conn, "Development"));

        Assert.DoesNotContain("SuperSecretPassword123", ex.Message);
        Assert.DoesNotContain("Uid=user", ex.Message);
    }

    [Theory]
    [InlineData("u819242402_Website_perf")]
    [InlineData("pirnav_perf_test")]
    [InlineData("pirnav_test")]
    public void DatabaseIsolationGuard_AllowsApprovedTestDatabases(string dbName)
    {
        var conn = $"Server=localhost;Port=3306;Database={dbName};Uid=test;Pwd=test;";
        DatabaseIsolationGuard.ValidateForNonProduction(conn, "Development");
        DatabaseIsolationGuard.ValidateForNonProduction(conn, "Testing");
    }

    [Fact]
    public void OutboundEmailGuard_EnforcesHourlyPerRecipientLimit()
    {
        using var cache = new MemoryCache(new MemoryCacheOptions());
        var guard = new OutboundEmailGuard(cache, NullLogger<OutboundEmailGuard>.Instance);

        Assert.True(guard.TryAllow("candidate@example.test"));
        Assert.True(guard.TryAllow("candidate@example.test"));
        Assert.True(guard.TryAllow("candidate@example.test"));
        Assert.False(guard.TryAllow("candidate@example.test"));
    }

    [Fact]
    public async Task NoOpEmailAndEmsServices_CaptureWithoutExternalCalls()
    {
        var capture = new FakeEmailCapture();
        var email = new NoOpEmailService(capture);
        await email.SendEmailAsync("test@example.test", "Subject", "<p>Body</p>");

        Assert.Single(capture.Messages);
        Assert.Equal("test@example.test", capture.Messages.First().ToEmail);

        var ems = new NoOpEmsService();
        var ok = await ems.SendToEms(new JobApplication { Id = 1, Name = "Test", Email = "t@example.test" });
        Assert.True(ok);
        Assert.Equal(1, ems.CallCount);
    }

    [Fact]
    public async Task EmsService_ThrowsWhenCredentialsMissing()
    {
        var config = new ConfigurationBuilder().Build();
        using var client = new HttpClient { BaseAddress = new Uri("https://ems.invalid/") };
        var service = new EmsService(client, config, NullLogger<EmsService>.Instance);

        await Assert.ThrowsAsync<InvalidOperationException>(() => service.GetToken());
    }

    [Fact]
    public async Task EmsService_UsesConfigAndPerRequestAuthHeader_WithoutConsoleTokenLeak()
    {
        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["EmsSettings:BaseUrl"] = "https://ems.example.test/",
                ["EmsSettings:Email"] = "svc@example.test",
                ["EmsSettings:Password"] = "synthetic-test-pass"
            })
            .Build();

        string? capturedAuth = null;
        var handler = new StubHttpMessageHandler(req =>
        {
            if (req.RequestUri!.AbsolutePath.EndsWith("api/Admin/login"))
            {
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent("{\"token\":\"synthetic-jwt-token\"}", Encoding.UTF8, "application/json")
                };
            }

            capturedAuth = req.Headers.Authorization?.ToString();
            return new HttpResponseMessage(HttpStatusCode.OK);
        });

        using var client = new HttpClient(handler) { BaseAddress = new Uri("https://ems.example.test/") };
        var service = new EmsService(client, config, NullLogger<EmsService>.Instance);

        var ok = await service.SendToEms(new JobApplication { Id = 42, Name = "Synthetic User", Email = "s@example.test" });

        Assert.True(ok);
        Assert.Equal("Bearer synthetic-jwt-token", capturedAuth);
        Assert.Null(client.DefaultRequestHeaders.Authorization);
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;
        public StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) => _responder = responder;
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(_responder(request));
    }
}
