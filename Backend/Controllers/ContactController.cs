using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Pirnav.API.DTOs;
using Pirnav.API.Helpers;
using Pirnav.API.Models;
using Pirnav.API.Services;
using System.Globalization;
using Microsoft.AspNetCore.RateLimiting;
using System.Text.RegularExpressions;

namespace Pirnav.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContactController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;
        private readonly IConfiguration _config;
        private readonly ILogger<ContactController> _logger;
        private readonly OutboundEmailGuard _emailGuard;
        private const int MaxBulkBatchSize = 100;

        public ContactController(
            AppDbContext context,
            IEmailService emailService,
            IConfiguration config,
            ILogger<ContactController> logger,
            OutboundEmailGuard emailGuard)
        {
            _context = context;
            _emailService = emailService;
            _config = config;
            _logger = logger;
            _emailGuard = emailGuard;
        }

        // ================= SEND MESSAGE =================

        [EnableRateLimiting("contactLimiter")]
        [HttpPost]
        public async Task<IActionResult> SendMessage(ContactMessage model)
        {
            // ================= BOT CHECK (HONEYPOT) =================

            if (!string.IsNullOrWhiteSpace(model.Website))
            {
                _logger.LogWarning("Contact form bot submission ignored for {Email}.", model.Email);

                return Ok(new
                {
                    success = true,
                    message = "Message sent successfully"
                });
            }

            // ================= REQUIRED FIELD VALIDATIONS =================

            if (string.IsNullOrWhiteSpace(model.Name))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Name is required."
                });
            }

            if (string.IsNullOrWhiteSpace(model.Email))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Email is required."
                });
            }

            if (string.IsNullOrWhiteSpace(model.Subject))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Subject is required."
                });
            }

            if (string.IsNullOrWhiteSpace(model.Message))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Message is required."
                });
            }



            if (model.Name.Length < 3)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Please enter a valid name."
                });
            }


            if (model.Message.Length < 5)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Message is too short."
                });
            }

            // ================= EMAIL FORMAT VALIDATION =================

            bool isValidEmail =
                System.Text.RegularExpressions.Regex.IsMatch(
                    model.Email,
                    @"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                );

            if (!isValidEmail)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Please enter a valid email address."
                });
            }

            // ================= DOMAIN EXISTENCE VALIDATION =================

            if (!IsValidEmailDomain(model.Email))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Please enter a valid email domain."
                });
            }


            if (EmailHelper.IsBlockedDomain(model.Email))
            {
                return BadRequest(new { message = "Temporary email addresses are not allowed." });
            }

            if (EmailHelper.IsSpamContent(model.Subject) ||
    EmailHelper.IsSpamContent(model.Message))
            {
                return BadRequest(new { message = "Spam content detected." });
            }

            model.CreatedDate = DateTime.UtcNow;
            model.Status = "Unread";

            _context.ContactMessages.Add(model);
            await _context.SaveChangesAsync();

            var formattedName = System.Net.WebUtility.HtmlEncode(
                string.IsNullOrWhiteSpace(model.Name)
                    ? "User"
                    : CultureInfo.CurrentCulture.TextInfo.ToTitleCase(model.Name.ToLower()));

            // Encode visitor input so it can't inject links or HTML into our emails
            var safeEmail = System.Net.WebUtility.HtmlEncode(model.Email);
            var safeSubject = System.Net.WebUtility.HtmlEncode(model.Subject);

            var logoUrl = _config["Branding:LogoUrl"] ?? "https://www.pirnav.com/images/pirnav-logo.png";
            

            // ================= COMMON HEADER =================
            var header = $@"
<div style='padding:25px;text-align:center;background:#ffffff;border-bottom:1px solid #e5e7eb'>
<img src='{logoUrl}' width='140' style='display:block;margin:auto;'/>
<h2 style='margin-top:15px;color:#111;font-weight:600'>Pirnav Support</h2>
</div>";

            // ================= COMMON FOOTER =================
            var footer = @"
<div style='text-align:center;padding:18px;background:#eef2f7;
font-size:12px;color:#555;line-height:1.6'>
<b>Pirnav Software Solutions Pvt Ltd</b><br/>
India, USA, UK, Canada<br/>
Email: contact@pirnav.com
</div>";

            // ================= HR EMAIL =================
            var hrSubject = $"New Contact Enquiry | {model.Subject ?? "No Subject"}";

            var hrBody = $@"
<div style='font-family:Segoe UI,Arial;background:#f4f6f8;padding:30px'>
<div style='max-width:650px;margin:auto;background:#fff;border-radius:10px;border:1px solid #e5e7eb;
box-shadow:0 2px 8px rgba(0,0,0,0.08);'>

{header}

<div style='background:#0A66C2;color:#fff;padding:15px;text-align:center;font-weight:600'>
New Contact Enquiry
</div>

<div style='padding:25px;color:#333;font-size:14px;line-height:1.6'>

<p>Hello Team,</p>

<p>A new enquiry has been received from the Pirnav website.</p>

<table style='width:100%;border-collapse:collapse;margin-top:15px'>
<tr><td style='padding:10px;font-weight:bold;background:#f9fafb'>Name</td><td style='padding:10px;background:#f1f5f9'>{formattedName}</td></tr>
<tr><td style='padding:10px;font-weight:bold;background:#f9fafb'>Email</td><td style='padding:10px;background:#f1f5f9'>{safeEmail}</td></tr>
<tr><td style='padding:10px;font-weight:bold;background:#f9fafb'>Subject</td><td style='padding:10px;background:#f1f5f9'>{safeSubject}</td></tr>
<tr><td style='padding:10px;font-weight:bold;background:#f9fafb'>Message</td><td style='padding:10px;background:#f1f5f9'>{System.Net.WebUtility.HtmlEncode(model.Message)}</td></tr>
</table>

<p style='margin-top:20px'>
Please review and respond at the earliest convenience.
</p>

<p style='margin-top:25px'>
Regards,<br/>
<b>Pirnav Recruitment System</b>
</p>

</div>

<div style='border-top:1px solid #e5e7eb'></div>

{footer}

</div>
</div>";

            var hrEmail = _config["EmailSettings:ContactEmail"];
            if (!string.IsNullOrEmpty(hrEmail))
            {
                try
                {
                    await _emailService.SendEmailAsync(
                        hrEmail,
                        hrSubject,
                        hrBody,
                        customSenderName: EmailService.FormatViaPirnavDisplayName(formattedName),
                        replyToEmail: model.Email,
                        replyToName: formattedName
                    );
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Failed to send contact notification email to HR.");
                }
            }

            // ================= USER EMAIL =================
            var userSubject = "Thank you for contacting Pirnav";

            var userBody = $@"
<div style='background:#f4f6f8;padding:30px;font-family:Segoe UI,Arial'>
<div style='max-width:650px;margin:auto;background:#fff;border-radius:10px;border:1px solid #e5e7eb'>

{header}

<div style='background:#0A66C2;color:#fff;text-align:center;padding:15px;font-weight:600'>
Thank You for Reaching Out
</div>

<div style='padding:25px;color:#333;font-size:15px;line-height:1.6'>

<p>Dear <b>{formattedName}</b>,</p>

<p>
Thank you for contacting <b>Pirnav Software Solutions Pvt Ltd</b>.
We have successfully received your enquiry regarding <b>{safeSubject}</b>.
</p>

<p>
Our team will review your message and respond within <b>24–48 business hours</b>.
</p>

<div style='background:#f1f5f9;border-left:4px solid #0A66C2;padding:12px;margin:20px 0;border-radius:5px'>
<b>Your Message:</b><br/>
{System.Net.WebUtility.HtmlEncode(model.Message)}
</div>

<div style='text-align:center;margin-top:25px'>
<a href='https://www.pirnav.com/careers'
style='background:#0A66C2;color:white;padding:12px 25px;
text-decoration:none;border-radius:6px;font-weight:600;display:inline-block'>
Explore Careers
</a>
</div>

<p style='margin-top:25px'>
Best regards,<br/>
<b>PIRNAV Software Solutions</b>
</p>

</div>

<div style='border-top:1px solid #e5e7eb'></div>

{footer}

</div>
</div>";

            var sendAutoReplies = _config.GetValue("EmailSettings:SendAutoReplies", true);

            if (sendAutoReplies && !string.IsNullOrEmpty(model.Email) && _emailGuard.TryAllow(model.Email))
            {
                try
                {
                    await _emailService.SendEmailAsync(
                        model.Email,
                        userSubject,
                        userBody,
                        customSenderName: "PIRNAV Software Solutions",
                        replyToEmail: hrEmail ?? _config["EmailSettings:ContactEmail"] ?? "contact@pirnav.com",
                        replyToName: "PIRNAV Software Solutions"
                    );
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Failed to send contact confirmation email to user.");
                }
            }

            return Ok(new
            {
                success = true,
                message = "Message sent successfully"
            });
        }

        // ================= ADMIN METHODS (UNCHANGED) =================

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpGet]
        public async Task<IActionResult> GetAllMessages(string? search, CancellationToken cancellationToken)
        {
            var query = _context.ContactMessages.AsNoTracking();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(x =>
                    x.Name.Contains(search) ||
                    x.Email.Contains(search) ||
                    x.Subject.Contains(search));
            }

            var messages = await query
                .OrderByDescending(x => x.CreatedDate)
                .ToListAsync(cancellationToken);

            return Ok(messages);
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
        {
            var message = await _context.ContactMessages
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

            if (message == null)
                return NotFound(new { message = "Message not found" });

            return Ok(message);
        }

        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpPut("mark-read/{id}")]
        public async Task<IActionResult> MarkAsRead(int id, CancellationToken cancellationToken)
        {
            var message = await _context.ContactMessages.FindAsync(new object[] { id }, cancellationToken);

            if (message == null)
                return NotFound(new { message = "Message not found" });

            if (message.Status == "Unread")
            {
                message.Status = "Read";
                await _context.SaveChangesAsync(cancellationToken);
            }

            return Ok(new
            {
                success = true,
                message = "Marked as read"
            });
        }

        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpPut("mark-replied/{id}")]
        public async Task<IActionResult> MarkAsReplied(int id, CancellationToken cancellationToken)
        {
            var message = await _context.ContactMessages.FindAsync(new object[] { id }, cancellationToken);

            if (message == null)
                return NotFound(new { message = "Message not found" });

            message.Status = "Replied";
            await _context.SaveChangesAsync(cancellationToken);

            return Ok(new
            {
                success = true,
                message = "Marked as replied"
            });
        }

        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpPut("mark-all-read")]
        public async Task<IActionResult> MarkAllAsRead(CancellationToken cancellationToken)
        {
            var unreadMessages = await _context.ContactMessages
                .Where(x => x.Status == "Unread")
                .ToListAsync(cancellationToken);

            foreach (var msg in unreadMessages)
            {
                msg.Status = "Read";
            }

            if (unreadMessages.Count > 0)
            {
                await _context.SaveChangesAsync(cancellationToken);
            }

            return Ok(new
            {
                success = true,
                updatedCount = unreadMessages.Count,
                message = unreadMessages.Count > 0
                    ? $"Marked {unreadMessages.Count} message(s) as read"
                    : "All messages are already read"
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpPut("bulk-status")]
        public async Task<IActionResult> BulkUpdateStatus([FromBody] ContactBulkStatusDto? dto)
        {
            if (dto == null || dto.Ids == null || dto.Ids.Count == 0)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "At least one contact message ID is required."
                });
            }

            if (dto.Ids.Any(id => id <= 0))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "All contact message IDs must be valid positive integers."
                });
            }

            var distinctIds = dto.Ids.Distinct().ToList();
            if (distinctIds.Count > MaxBulkBatchSize)
            {
                return BadRequest(new
                {
                    success = false,
                    message = $"Bulk update is limited to {MaxBulkBatchSize} messages per request."
                });
            }

            var normalizedInput = (dto.Status ?? string.Empty).Trim();
            string? canonicalStatus = null;
            if (string.Equals(normalizedInput, "Read", StringComparison.OrdinalIgnoreCase))
            {
                canonicalStatus = "Read";
            }
            else if (string.Equals(normalizedInput, "Replied", StringComparison.OrdinalIgnoreCase))
            {
                canonicalStatus = "Replied";
            }

            if (canonicalStatus == null)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Invalid status. Allowed bulk target statuses: Read, Replied."
                });
            }

            await using var tx = await _context.Database.BeginTransactionAsync();

            var messages = await _context.ContactMessages
                .Where(m => distinctIds.Contains(m.Id))
                .ToListAsync();

            if (messages.Count != distinctIds.Count)
            {
                var foundIds = messages.Select(m => m.Id).ToHashSet();
                var missingIds = distinctIds.Where(id => !foundIds.Contains(id)).ToList();
                return NotFound(new
                {
                    success = false,
                    missingIds,
                    message = "One or more selected messages were not found or may have been removed."
                });
            }

            if (canonicalStatus == "Read")
            {
                var repliedIds = messages
                    .Where(m => string.Equals(m.Status, "Replied", StringComparison.OrdinalIgnoreCase))
                    .Select(m => m.Id)
                    .ToList();

                if (repliedIds.Count > 0)
                {
                    return BadRequest(new
                    {
                        success = false,
                        invalidIds = repliedIds,
                        message = "Replied messages cannot be changed back to Read."
                    });
                }
            }

            var updatedCount = 0;
            foreach (var msg in messages)
            {
                if (canonicalStatus == "Read")
                {
                    if (string.Equals(msg.Status, "Unread", StringComparison.OrdinalIgnoreCase))
                    {
                        msg.Status = "Read";
                        updatedCount++;
                    }
                }
                else if (!string.Equals(msg.Status, "Replied", StringComparison.OrdinalIgnoreCase))
                {
                    msg.Status = "Replied";
                    updatedCount++;
                }
            }

            if (updatedCount > 0)
            {
                await _context.SaveChangesAsync();
            }

            await tx.CommitAsync();

            var actorName = User?.Identity?.Name ?? "Admin";
            _logger.LogInformation(
                "Audit: Bulk contact status update to {Status} by {Actor} for {TotalCount} message(s) ({UpdatedCount} updated). No emails sent.",
                canonicalStatus,
                actorName,
                messages.Count,
                updatedCount);

            return Ok(new
            {
                success = true,
                status = canonicalStatus,
                totalSelected = messages.Count,
                updatedCount,
                message = updatedCount > 0
                    ? $"Updated {updatedCount} message(s) to {canonicalStatus}."
                    : $"All {messages.Count} selected message(s) are already {canonicalStatus}."
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
        {
            var message = await _context.ContactMessages.FindAsync(new object[] { id }, cancellationToken);

            if (message == null)
                return NotFound(new { message = "Message not found" });

            _context.ContactMessages.Remove(message);
            await _context.SaveChangesAsync(cancellationToken);

            return Ok(new
            {
                success = true,
                message = "Deleted successfully"
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpGet("unread-count")]
        public async Task<IActionResult> GetUnreadCount(CancellationToken cancellationToken)
        {
            var count = await _context.ContactMessages
                .CountAsync(x => x.Status == "Unread", cancellationToken);

            return Ok(new { unread = count });
        }


        private bool IsValidEmailDomain(string email)
{
    try
    {
        var domain = email.Split('@').Last();

        return System.Net.Dns
            .GetHostEntry(domain) != null;
    }
    catch
    {
        return false;
    }
}
    }
}
