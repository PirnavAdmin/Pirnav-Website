using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using MimeKit;
using Pirnav.API.Models;
using Pirnav.API.Services;
using Xunit;

namespace Pirnav.API.Tests;

public class EmailRoutingTests
{
    private const string SmtpAuthEmail = "noreply@pirnav.com";
    private const string SmtpDefaultName = "PIRNAV Software Solutions";

    [Fact]
    public void BuildMimeMessage_DemoInternalNotification_SetsViaPirnavAndCustomerReplyTo_EvenWhenCustomSenderDiffersFromAuth()
    {
        var message = EmailService.BuildMimeMessage(
            smtpSenderEmail: SmtpAuthEmail,
            smtpSenderName: SmtpDefaultName,
            authEmail: SmtpAuthEmail,
            toEmail: "contact@pirnav.com",
            subject: "New Product Demo Request",
            body: "<p>Demo</p>",
            customSenderEmail: "contact@pirnav.com",
            customSenderName: EmailService.FormatViaPirnavDisplayName("Asha Rao"),
            replyToEmail: "asha.rao@acme.test",
            replyToName: "Asha Rao");

        var from = Assert.IsType<MailboxAddress>(message.From.Single());
        var to = Assert.IsType<MailboxAddress>(message.To.Single());
        var replyTo = Assert.IsType<MailboxAddress>(message.ReplyTo.Single());

        Assert.Equal("Asha Rao via PIRNAV", from.Name);
        Assert.Equal("contact@pirnav.com", from.Address);
        Assert.Equal("contact@pirnav.com", to.Address);
        Assert.Equal("asha.rao@acme.test", replyTo.Address);
        Assert.Equal("Asha Rao", replyTo.Name);
    }

    [Fact]
    public void BuildMimeMessage_DemoAndCareerConfirmations_UseOfficialBrandingAndBusinessReplyTo()
    {
        var message = EmailService.BuildMimeMessage(
            smtpSenderEmail: SmtpAuthEmail,
            smtpSenderName: SmtpDefaultName,
            authEmail: SmtpAuthEmail,
            toEmail: "visitor@example.test",
            subject: "Confirmation",
            body: "<p>Confirmed</p>",
            customSenderEmail: "contact@pirnav.com",
            customSenderName: "PIRNAV Software Solutions",
            replyToEmail: "contact@pirnav.com",
            replyToName: "PIRNAV Software Solutions");

        var from = Assert.IsType<MailboxAddress>(message.From.Single());
        var to = Assert.IsType<MailboxAddress>(message.To.Single());
        var replyTo = Assert.IsType<MailboxAddress>(message.ReplyTo.Single());

        Assert.Equal("PIRNAV Software Solutions", from.Name);
        Assert.Equal("contact@pirnav.com", from.Address);
        Assert.Equal("visitor@example.test", to.Address);
        Assert.Equal("contact@pirnav.com", replyTo.Address);
    }

    [Fact]
    public void BuildMimeMessage_CareerInternalAndContactInternal_RouteReplyToVisitorWithoutSpoofingFrom()
    {
        var careerMsg = EmailService.BuildMimeMessage(
            smtpSenderEmail: SmtpAuthEmail,
            smtpSenderName: SmtpDefaultName,
            authEmail: SmtpAuthEmail,
            toEmail: "contact@pirnav.com",
            subject: "New Job Application",
            body: "<p>Application</p>",
            customSenderEmail: "career@pirnav.com",
            customSenderName: EmailService.FormatViaPirnavDisplayName("Rahul Verma"),
            replyToEmail: "rahul.verma@candidate.test",
            replyToName: "Rahul Verma");

        var careerFrom = Assert.IsType<MailboxAddress>(careerMsg.From.Single());
        var careerReplyTo = Assert.IsType<MailboxAddress>(careerMsg.ReplyTo.Single());
        Assert.Equal("Rahul Verma via PIRNAV", careerFrom.Name);
        Assert.Equal("career@pirnav.com", careerFrom.Address);
        Assert.Equal("rahul.verma@candidate.test", careerReplyTo.Address);

        var contactMsg = EmailService.BuildMimeMessage(
            smtpSenderEmail: SmtpAuthEmail,
            smtpSenderName: SmtpDefaultName,
            authEmail: SmtpAuthEmail,
            toEmail: "contact@pirnav.com",
            subject: "Website Enquiry",
            body: "<p>Hello</p>",
            customSenderName: EmailService.FormatViaPirnavDisplayName("Meera Nair"),
            replyToEmail: "meera.nair@client.test",
            replyToName: "Meera Nair");

        var contactFrom = Assert.IsType<MailboxAddress>(contactMsg.From.Single());
        var contactReplyTo = Assert.IsType<MailboxAddress>(contactMsg.ReplyTo.Single());
        Assert.Equal("Meera Nair via PIRNAV", contactFrom.Name);
        Assert.Equal(SmtpAuthEmail, contactFrom.Address);
        Assert.Equal("meera.nair@client.test", contactReplyTo.Address);
    }

    [Theory]
    [InlineData("not-an-email")]
    [InlineData("evil@attacker.test\r\nBcc: victim@pirnav.com")]
    [InlineData("evil@attacker.test\nSubject: Injected")]
    public void BuildMimeMessage_InvalidOrInjectedReplyTo_IsIgnoredSafely(string badReplyTo)
    {
        var message = EmailService.BuildMimeMessage(
            smtpSenderEmail: SmtpAuthEmail,
            smtpSenderName: SmtpDefaultName,
            authEmail: SmtpAuthEmail,
            toEmail: "contact@pirnav.com",
            subject: "Test\r\nBcc: evil@attacker.test",
            body: "<p>Body</p>",
            customSenderName: "Test\r\nName",
            replyToEmail: badReplyTo);

        Assert.Empty(message.ReplyTo);
        Assert.DoesNotContain("\r", message.Subject);
        Assert.DoesNotContain("\n", message.Subject);
    }

    [Fact]
    public async Task DemoEmailOutboxWorker_Retry_PreservesCustomerReplyToForInternalNotification()
    {
        var capture = new FakeEmailCapture();
        var services = new ServiceCollection();
        var dbName = "outbox-retry-" + Guid.NewGuid().ToString("N");

        services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase(dbName));
        services.AddScoped<IEmailService>(_ => new NoOpEmailService(capture));

        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["DemoEmailSettings:EnableOutboxDelivery"] = "true",
                ["DemoEmailSettings:CustomerReplyToEmail"] = "contact@pirnav.com"
            })
            .Build();

        using var provider = services.BuildServiceProvider();
        using (var seedScope = provider.CreateScope())
        {
            var db = seedScope.ServiceProvider.GetRequiredService<AppDbContext>();
            var demo = new DemoRequest
            {
                Id = 101,
                ReferenceNumber = "PIR-DEMO-2026-000101",
                ProductId = "pulseleef",
                ProductName = "PulseLeef",
                Name = "Kiran Patel",
                Email = "kiran.patel@hospital.test",
                Phone = "9999999999",
                Company = "Care Clinic",
                Message = "Need demo",
                Status = "New",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };
            db.DemoRequests.Add(demo);
            db.EmailOutboxes.AddRange(
                new EmailOutbox
                {
                    EmailType = "InternalNotification",
                    RecipientEmail = "contact@pirnav.com",
                    SenderEmail = "contact@pirnav.com",
                    SenderName = "Kiran Patel via PIRNAV",
                    Subject = "New Product Demo Request",
                    HtmlBody = "<p>Internal</p>",
                    RelatedDemoRequestId = 101,
                    DeliveryStatus = "Failed",
                    AttemptCount = 1,
                    MaxAttempts = 5,
                    NextRetryAt = DateTime.UtcNow.AddMinutes(-1),
                    CreatedAt = DateTime.UtcNow
                },
                new EmailOutbox
                {
                    EmailType = "CustomerAcknowledgement",
                    RecipientEmail = "kiran.patel@hospital.test",
                    SenderEmail = "contact@pirnav.com",
                    SenderName = "PIRNAV Software Solutions",
                    Subject = "Demo Request Confirmed",
                    HtmlBody = "<p>Customer</p>",
                    RelatedDemoRequestId = 101,
                    DeliveryStatus = "Failed",
                    AttemptCount = 1,
                    MaxAttempts = 5,
                    NextRetryAt = DateTime.UtcNow.AddMinutes(-1),
                    CreatedAt = DateTime.UtcNow
                });
            await db.SaveChangesAsync();
        }

        var worker = new DemoEmailOutboxWorker(
            provider.GetRequiredService<IServiceScopeFactory>(),
            NullLogger<DemoEmailOutboxWorker>.Instance,
            config);

        var sent = await worker.ProcessPendingBatchAsync();
        Assert.Equal(2, sent);

        var messages = capture.Messages.ToList();
        var internalSent = Assert.Single(messages, m => m.ToEmail == "contact@pirnav.com");
        var customerSent = Assert.Single(messages, m => m.ToEmail == "kiran.patel@hospital.test");

        Assert.Equal("Kiran Patel via PIRNAV", internalSent.CustomSenderName);
        Assert.Equal("kiran.patel@hospital.test", internalSent.ReplyToEmail);
        Assert.Equal("Kiran Patel", internalSent.ReplyToName);

        Assert.Equal("PIRNAV Software Solutions", customerSent.CustomSenderName);
        Assert.Equal("contact@pirnav.com", customerSent.ReplyToEmail);
    }

    [Fact]
    public void ContactEmailTemplateService_RendersDynamicValuesAndOfficialBranding_WithHtmlEncoding()
    {
        var rendered = ContactEmailTemplateService.BuildVisitorAcknowledgementEmail(
            visitorName: "Arun Kumar",
            visitorEmail: "arun@example.com",
            subjectText: "Software Development <script>alert(1)</script>",
            messageText: "I would like to discuss a custom software solution.\nLine 2.",
            baseUrl: "http://localhost:5173");

        Assert.Equal("Thank you for contacting PIRNAV Software Solutions", rendered.Subject);
        Assert.Contains("Enquiry Received!", rendered.HtmlBody);
        Assert.Contains("Hi Arun Kumar,", rendered.HtmlBody);
        Assert.Contains("arun@example.com", rendered.HtmlBody);
        Assert.Contains("https://www.pirnav.com/services", rendered.HtmlBody);
        Assert.Contains("contact@pirnav.com", rendered.HtmlBody);
        Assert.Contains("040-35339312", rendered.HtmlBody);
        Assert.Contains("cid:pirnav-logo-white", rendered.HtmlBody);
        Assert.Contains("cid:pirnav-customer-wave", rendered.HtmlBody);
        Assert.DoesNotContain("<script>", rendered.HtmlBody);
        Assert.DoesNotContain("localhost", rendered.HtmlBody);
        Assert.Contains("Best regards,\nPIRNAV Software Solutions", rendered.TextBody);
    }
}
