using System.Collections.Concurrent;

namespace Pirnav.API.Services;

public interface IEmailService
{
    Task SendEmailAsync(
        string toEmail,
        string subject,
        string body,
        string? customSenderEmail = null,
        string? customSenderName = null,
        string? customPassword = null,
        string? plainTextBody = null,
        string? replyToEmail = null,
        string? attachmentFilePath = null,
        string? attachmentDisplayName = null);
}

public sealed record CapturedEmailRecord(
    string ToEmail,
    string Subject,
    DateTime TimestampUtc);

public sealed class FakeEmailCapture
{
    private readonly ConcurrentQueue<CapturedEmailRecord> _messages = new();

    public IReadOnlyCollection<CapturedEmailRecord> Messages => _messages.ToArray();

    public void Record(string toEmail, string subject)
    {
        _messages.Enqueue(new CapturedEmailRecord(toEmail, subject, DateTime.UtcNow));
    }

    public void Clear()
    {
        while (_messages.TryDequeue(out _)) { }
    }
}

public sealed class NoOpEmailService : IEmailService
{
    private readonly FakeEmailCapture _capture;

    public NoOpEmailService(FakeEmailCapture capture)
    {
        _capture = capture;
    }

    public Task SendEmailAsync(
        string toEmail,
        string subject,
        string body,
        string? customSenderEmail = null,
        string? customSenderName = null,
        string? customPassword = null,
        string? plainTextBody = null,
        string? replyToEmail = null,
        string? attachmentFilePath = null,
        string? attachmentDisplayName = null)
    {
        _capture.Record(toEmail, subject);
        return Task.CompletedTask;
    }
}
