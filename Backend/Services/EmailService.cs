
using System.Text.RegularExpressions;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using Pirnav.API.Models;

namespace Pirnav.API.Services
{
    public class EmailService : IEmailService
    {
        private static readonly Regex CidRegex = new(
            @"cid:(?<id>pirnav-[a-z0-9-]+)",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private readonly AwsSecretService _awsSecretService;
        private readonly ILogger<EmailService> _logger;
        private readonly string _emailAssetsDir;

        public EmailService(
            AwsSecretService awsSecretService,
            ILogger<EmailService> logger,
            IWebHostEnvironment env)
        {
            _awsSecretService = awsSecretService;
            _logger = logger;
            var candidates = new[]
            {
                string.IsNullOrWhiteSpace(env.WebRootPath)
                    ? string.Empty
                    : Path.Combine(env.WebRootPath, "images", "email"),
                Path.Combine(env.ContentRootPath, "wwwroot", "images", "email"),
                Path.Combine(AppContext.BaseDirectory, "wwwroot", "images", "email")
            };
            _emailAssetsDir = candidates.FirstOrDefault(p => !string.IsNullOrWhiteSpace(p) && Directory.Exists(p))
                ?? Path.Combine(env.ContentRootPath, "wwwroot", "images", "email");
        }

        public async Task SendEmailAsync(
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
            try
            {
                var smtp = await _awsSecretService.GetSmtpSettingsAsync();

                var authEmail = smtp.EMAIL_SENDER_EMAIL;
                var authPassword = string.IsNullOrWhiteSpace(customPassword)
                    ? smtp.EMAIL_PASSWORD
                    : customPassword;
                if (!string.IsNullOrWhiteSpace(customPassword) && !string.IsNullOrWhiteSpace(customSenderEmail))
                {
                    authEmail = customSenderEmail.Trim();
                }

                var message = BuildMimeMessage(
                    smtp.EMAIL_SENDER_EMAIL,
                    smtp.EMAIL_SENDER_NAME,
                    authEmail,
                    toEmail,
                    subject,
                    body,
                    customSenderEmail,
                    customSenderName,
                    plainTextBody,
                    replyToEmail,
                    replyToName,
                    out var resolvedFromEmail,
                    out var invalidReplyTo);

                if (invalidReplyTo)
                {
                    _logger.LogWarning("Ignored invalid or unsafe Reply-To email address for recipient {Recipient}.", toEmail);
                }

                var bodyBuilder = new BodyBuilder
                {
                    HtmlBody = body
                };
                AttachReferencedCidAssets(bodyBuilder, body);
                if (!string.IsNullOrWhiteSpace(attachmentFilePath))
                {
                    if (File.Exists(attachmentFilePath))
                    {
                        var attachment = await bodyBuilder.Attachments.AddAsync(attachmentFilePath);
                        if (!string.IsNullOrWhiteSpace(attachmentDisplayName))
                        {
                            var safeName = Path.GetFileName(attachmentDisplayName.Trim());
                            if (!string.IsNullOrWhiteSpace(safeName))
                            {
                                if (attachment.ContentDisposition != null)
                                    attachment.ContentDisposition.FileName = safeName;
                                attachment.ContentType.Name = safeName;
                            }
                        }
                    }
                    else
                    {
                        _logger.LogWarning("Email attachment file not found: {FilePath}", attachmentFilePath);
                    }
                }
                if (!string.IsNullOrWhiteSpace(plainTextBody))
                {
                    bodyBuilder.TextBody = plainTextBody;
                }
                message.Body = bodyBuilder.ToMessageBody();

                using var client = new SmtpClient { Timeout = 15000 };

                await client.ConnectAsync(
                    smtp.SMTP_SERVER,
                    int.Parse(smtp.SMTP_PORT),
                    SecureSocketOptions.Auto
                );

                await client.AuthenticateAsync(
                    authEmail,
                    authPassword
                );

                var smtpResponse = await client.SendAsync(message);

                await client.DisconnectAsync(true);

                _logger.LogInformation(
                    "SMTP server accepted message for {Recipient} via {SmtpHost} (MessageId={MessageId}, From={From}, ReplyToCount={ReplyToCount}, LinkedResources={CidCount}, Response={SmtpResponse})",
                    toEmail,
                    smtp.SMTP_SERVER,
                    message.MessageId,
                    resolvedFromEmail,
                    message.ReplyTo.Count,
                    bodyBuilder.LinkedResources.Count,
                    smtpResponse);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Email sending failed for recipient {Recipient}", toEmail);
                throw;
            }
        }

        public static MimeMessage BuildMimeMessage(
            string smtpSenderEmail,
            string? smtpSenderName,
            string authEmail,
            string toEmail,
            string subject,
            string body,
            string? customSenderEmail = null,
            string? customSenderName = null,
            string? plainTextBody = null,
            string? replyToEmail = null,
            string? replyToName = null)
        {
            return BuildMimeMessage(
                smtpSenderEmail,
                smtpSenderName,
                authEmail,
                toEmail,
                subject,
                body,
                customSenderEmail,
                customSenderName,
                plainTextBody,
                replyToEmail,
                replyToName,
                out _,
                out _);
        }

        private static MimeMessage BuildMimeMessage(
            string smtpSenderEmail,
            string? smtpSenderName,
            string authEmail,
            string toEmail,
            string subject,
            string body,
            string? customSenderEmail,
            string? customSenderName,
            string? plainTextBody,
            string? replyToEmail,
            string? replyToName,
            out string resolvedFromEmail,
            out bool invalidReplyTo)
        {
            invalidReplyTo = false;
            var message = new MimeMessage();

            var safeAuthEmail = TryParseSafeAddress(authEmail, out var authMailbox)
                ? authMailbox!.Address
                : smtpSenderEmail.Trim();

            var defaultSenderName = SanitizeDisplayName(smtpSenderName);
            if (string.IsNullOrWhiteSpace(defaultSenderName))
                defaultSenderName = "PIRNAV Software Solutions";

            var fromName = SanitizeDisplayName(customSenderName);
            if (string.IsNullOrWhiteSpace(fromName))
                fromName = defaultSenderName;

            var fromEmail = safeAuthEmail;
            if (!string.IsNullOrWhiteSpace(customSenderEmail) && TryParseSafeAddress(customSenderEmail, out var customMailbox))
            {
                var customDomain = customMailbox!.Address.Split('@').LastOrDefault()?.Trim() ?? string.Empty;
                var authDomain = safeAuthEmail.Split('@').LastOrDefault()?.Trim() ?? string.Empty;
                if (string.Equals(customDomain, authDomain, StringComparison.OrdinalIgnoreCase))
                {
                    fromEmail = customMailbox.Address;
                }
            }

            resolvedFromEmail = fromEmail;
            message.From.Add(new MailboxAddress(fromName, fromEmail));

            if (!string.Equals(fromEmail, safeAuthEmail, StringComparison.OrdinalIgnoreCase))
            {
                message.Sender = new MailboxAddress(defaultSenderName, safeAuthEmail);
            }

            if (!string.IsNullOrWhiteSpace(replyToEmail))
            {
                if (TryParseSafeAddress(replyToEmail, out var replyToMailbox))
                {
                    var safeReplyToName = SanitizeDisplayName(replyToName);
                    if (string.IsNullOrWhiteSpace(safeReplyToName))
                        safeReplyToName = replyToMailbox!.Name;

                    message.ReplyTo.Add(new MailboxAddress(safeReplyToName ?? string.Empty, replyToMailbox!.Address));
                }
                else
                {
                    invalidReplyTo = true;
                }
            }

            foreach (var recipient in toEmail.Split(new[] { ',', ';' }, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                if (TryParseSafeAddress(recipient, out var toMailbox))
                {
                    message.To.Add(new MailboxAddress(toMailbox!.Name ?? string.Empty, toMailbox.Address));
                }
            }

            message.Subject = SanitizeHeaderText(subject);

            var bodyBuilder = new BodyBuilder { HtmlBody = body };
            if (!string.IsNullOrWhiteSpace(plainTextBody))
                bodyBuilder.TextBody = plainTextBody;
            message.Body = bodyBuilder.ToMessageBody();

            return message;
        }

        public static string FormatViaPirnavDisplayName(string? visitorName)
        {
            var clean = SanitizeDisplayName(visitorName);
            return string.IsNullOrWhiteSpace(clean) ? "Website Visitor via PIRNAV" : $"{clean} via PIRNAV";
        }

        private static string SanitizeHeaderText(string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return string.Empty;

            return value.Replace("\r", " ").Replace("\n", " ").Replace("\0", string.Empty).Trim();
        }

        private static string SanitizeDisplayName(string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return string.Empty;

            var cleaned = value.Replace("\r", " ").Replace("\n", " ").Replace("\0", string.Empty).Trim();
            return Regex.Replace(cleaned, @"\s+", " ");
        }

        private static bool TryParseSafeAddress(string? rawEmail, out MailboxAddress? parsed)
        {
            parsed = null;
            if (string.IsNullOrWhiteSpace(rawEmail))
                return false;

            if (rawEmail.IndexOfAny(new[] { '\r', '\n', '\0' }) >= 0)
                return false;

            var trimmed = rawEmail.Trim();
            if (!MailboxAddress.TryParse(ParserOptions.Default, trimmed, out var candidate))
                return false;

            if (string.IsNullOrWhiteSpace(candidate.Address) ||
                !candidate.Address.Contains('@') ||
                candidate.Address.IndexOfAny(new[] { '\r', '\n', '\0', ' ' }) >= 0)
                return false;

            parsed = candidate;
            return true;
        }

        public Task SendEmailWithAttachmentAsync(
            string toEmail,
            string subject,
            string body,
            string filePath)
        {
            return SendEmailAsync(
                toEmail,
                subject,
                body,
                attachmentFilePath: filePath);
        }

        private void AttachReferencedCidAssets(BodyBuilder bodyBuilder, string? htmlBody)
        {
            if (string.IsNullOrWhiteSpace(htmlBody) || !Directory.Exists(_emailAssetsDir))
                return;

            var attached = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (Match match in CidRegex.Matches(htmlBody))
            {
                var cid = match.Groups["id"].Value;
                if (!attached.Add(cid))
                    continue;

                var filePath = Path.Combine(_emailAssetsDir, $"{cid}.png");
                if (!File.Exists(filePath))
                {
                    _logger.LogWarning("Email CID asset not found: {AssetPath}", filePath);
                    continue;
                }

                var resource = bodyBuilder.LinkedResources.Add(filePath);
                resource.ContentId = cid;
                resource.ContentDisposition = new ContentDisposition(ContentDisposition.Inline);
            }
        }
    }
}
