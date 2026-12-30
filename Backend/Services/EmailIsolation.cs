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
        string? attachmentDisplayName = null,
        string? replyToName = null);
}

public sealed record CapturedEmailRecord(
    string ToEmail,
    string Subject,
    string? CustomSenderName = null,
    string? ReplyToEmail = null,
    string? ReplyToName = null)
{
    public DateTime TimestampUtc { get; init; } = DateTime.UtcNow;
}

public sealed class FakeEmailCapture
{
    private readonly ConcurrentQueue<CapturedEmailRecord> _messages = new();

    public IReadOnlyCollection<CapturedEmailRecord> Messages => _messages.ToArray();

    public void Record(
        string toEmail,
        string subject,
        string? customSenderName = null,
        string? replyToEmail = null,
        string? replyToName = null)
    {
        _messages.Enqueue(new CapturedEmailRecord(toEmail, subject, customSenderName, replyToEmail, replyToName));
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
        string? attachmentDisplayName = null,
        string? replyToName = null)
    {
        _capture.Record(toEmail, subject, customSenderName, replyToEmail, replyToName);
        return Task.CompletedTask;
    }
}
