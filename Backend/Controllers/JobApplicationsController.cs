using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Pirnav.API.Models;
using Pirnav.API.Services;
using Pirnav.API.Helpers;

namespace Pirnav.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobApplicationsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _environment;
        private readonly IEmailService _emailService;
        private readonly JobApplicationService _jobApplicationService;
        private readonly FileUploadService _fileUploadService;
        private readonly IConfiguration _config;
        private readonly OutboundEmailGuard _emailGuard;
        private readonly ILogger<JobApplicationsController> _logger;

        public JobApplicationsController(
            AppDbContext context,
            IWebHostEnvironment environment,
            IEmailService emailService,
            JobApplicationService jobApplicationService,
            FileUploadService fileUploadService,
            IConfiguration config,
            OutboundEmailGuard emailGuard,
            ILogger<JobApplicationsController> logger)
        {
            _context = context;
            _environment = environment;
            _emailService = emailService;
            _jobApplicationService = jobApplicationService;
            _fileUploadService = fileUploadService;
            _config = config;
            _emailGuard = emailGuard;
            _logger = logger;
        }

        // ================= APPLY JOB =================
        [AllowAnonymous]
        [HttpPost]
        [EnableRateLimiting("jobApplyLimiter")]
        public async Task<IActionResult> Apply([FromForm] JobApplicationRequest request)
        {
            // Bot check (honeypot): pretend success, save and send nothing
            if (!string.IsNullOrWhiteSpace(request.Website))
                return Ok(new { message = "Application submitted successfully" });

            request.Email = request.Email?.Trim().ToLower();

            if (EmailHelper.IsBlockedDomain(request.Email))
            {
                return BadRequest(new { message = "Temporary email addresses are not allowed." });
            }

            request.Name = InputSanitizer.Clean(request.Name ?? "");
            request.CurrentLocation = InputSanitizer.Clean(request.CurrentLocation ?? "");
            //request.LinkedInUrl = InputSanitizer.Clean(request.LinkedInUrl ?? "");
            request.PhoneNumber = InputSanitizer.Clean(request.PhoneNumber ?? "");

            if (request.Resume == null)
                return BadRequest(new { message = "Resume is required" });

            if (!request.JobId.HasValue)
                return BadRequest(new { message = "JobId is required" });

            var job = await _context.Jobs
                .AsNoTracking()
                .Where(x => x.Id == request.JobId.Value && x.Status == "open" && (x.IsActive ?? true))
                .Select(x => new { x.Id, x.JobTitle })
                .FirstOrDefaultAsync();

            if (job == null)
                return BadRequest(new { message = "Invalid or closed job opening" });

            //  CHECK DUPLICATE APPLICATION
            var alreadyApplied = await _context.JobApplications
                .AnyAsync(x => x.Email == request.Email && x.JobId == request.JobId);

            if (alreadyApplied)
            {
                return BadRequest(new { message = "You have already applied for this job" });
            }

            var resumePath = await _fileUploadService.UploadResumeAsync(request.Resume);

            if (resumePath == null)
                return BadRequest(new { message = "Invalid resume file." });

            var application = new JobApplication
            {
                JobId = request.JobId.Value,
                Name = request.Name,
                Email = request.Email,
                PhoneNumber = request.PhoneNumber,
                Gender = request.Gender,
                TotalExperience = request.TotalExperience,
                CurrentCTC = request.CurrentCTC.HasValue ? (decimal)request.CurrentCTC.Value : null,
                ExpectedCTC = request.ExpectedCTC.HasValue ? (decimal)request.ExpectedCTC.Value : null,
                NoticePeriod = request.NoticePeriod,
                CurrentLocation = request.CurrentLocation,
                //LinkedInUrl = request.LinkedInUrl,
                ResumePath = resumePath,
                Status = "Pending",
                AppliedDate = DateTime.UtcNow
            };

            await _jobApplicationService.AddApplication(application);

            var referenceNumber = CareersEmailTemplateService.BuildApplicationReference(application);
            var jobTitle = string.IsNullOrWhiteSpace(job.JobTitle) ? "Open Position" : job.JobTitle.Trim();
            var baseUrl = (_config["CareersEmailSettings:PublicBaseUrl"]
                ?? _config["DemoEmailSettings:PublicBaseUrl"]
                ?? "https://www.pirnav.com").TrimEnd('/');
            var senderEmail = _config["CareersEmailSettings:SenderEmail"]
                ?? _config["EmailSettings:SenderEmail"];
            var confirmationSenderName = "PIRNAV Software Solutions";
            var hrSenderName = EmailService.FormatViaPirnavDisplayName(application.Name);
            var replyToEmail = _config["CareersEmailSettings:ReplyToEmail"]
                ?? _config["EmailSettings:CareersEmail"]
                ?? _config["EmailSettings:ContactEmail"]
                ?? "contact@pirnav.com";
            var hrRecipient = _config["CareersEmailSettings:InternalNotificationEmail"]
                ?? _config["EmailSettings:CareersEmail"]
                ?? _config["EmailSettings:ContactEmail"]
                ?? "contact@pirnav.com";

            var webRoot = string.IsNullOrWhiteSpace(_environment.WebRootPath)
                ? Path.Combine(_environment.ContentRootPath, "wwwroot")
                : _environment.WebRootPath;
            var resumePhysicalPath = Path.Combine(
                webRoot,
                resumePath.TrimStart('/', '\\').Replace('/', Path.DirectorySeparatorChar));

            // ===== HR NOTIFICATION EMAIL =====
            try
            {
                var hrMail = CareersEmailTemplateService.BuildHrNotificationEmail(
                    application,
                    jobTitle,
                    referenceNumber,
                    request.Resume.FileName,
                    request.Resume.Length,
                    baseUrl);

                await _emailService.SendEmailAsync(
                    hrRecipient,
                    hrMail.Subject,
                    hrMail.HtmlBody,
                    customSenderEmail: senderEmail,
                    customSenderName: hrSenderName,
                    plainTextBody: hrMail.TextBody,
                    replyToEmail: application.Email,
                    attachmentFilePath: resumePhysicalPath,
                    attachmentDisplayName: request.Resume.FileName,
                    replyToName: application.Name);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "Failed to deliver HR notification email for application {ReferenceNumber}.",
                    referenceNumber);
            }

            // ===== CANDIDATE CONFIRMATION EMAIL =====
            try
            {
                var sendConfirmation = _config.GetValue("CareersEmailSettings:SendCandidateConfirmation", true);
                if (sendConfirmation && _emailGuard.TryAllow(application.Email))
                {
                    var candidateMail = CareersEmailTemplateService.BuildCandidateConfirmationEmail(
                        application,
                        jobTitle,
                        referenceNumber,
                        baseUrl);

                    await _emailService.SendEmailAsync(
                        application.Email,
                        candidateMail.Subject,
                        candidateMail.HtmlBody,
                        customSenderEmail: senderEmail,
                        customSenderName: confirmationSenderName,
                        plainTextBody: candidateMail.TextBody,
                        replyToEmail: replyToEmail,
                        replyToName: confirmationSenderName);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "Failed to deliver candidate confirmation email for application {ReferenceNumber}.",
                    referenceNumber);
            }

            return Ok(new
            {
                message = "Application submitted successfully",
                referenceNumber,
                jobTitle
            });
        }

        // ================= GET APPLICATIONS =================
        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpGet]
        public async Task<IActionResult> GetApplications(
            int pageNumber = 1,
            int pageSize = 10,
            string? status = null,
            string? search = null,
            string? position = null,
            string? dateFilter = null,
            string sortBy = "AppliedDate",
            string sortOrder = "desc")
        {
            pageNumber = Math.Max(1, pageNumber);
            pageSize = Math.Clamp(pageSize, 1, 100);

            var query = _context.JobApplications
                .Where(x => !x.IsDeleted)
                .AsNoTracking()
                .Include(x => x.Job)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(status) && !string.Equals(status, "all", StringComparison.OrdinalIgnoreCase))
            {
                var statusTerm = status.Trim().ToLowerInvariant();
                query = query.Where(x => x.Status != null && x.Status.ToLower() == statusTerm);
            }

            if (!string.IsNullOrWhiteSpace(position) && !string.Equals(position, "all", StringComparison.OrdinalIgnoreCase))
            {
                var posTerm = position.Trim();
                query = query.Where(x => x.Job != null && x.Job.JobTitle == posTerm);
            }

            if (!string.IsNullOrWhiteSpace(dateFilter) && !string.Equals(dateFilter, "all", StringComparison.OrdinalIgnoreCase))
            {
                var today = DateTime.Today;
                if (string.Equals(dateFilter, "today", StringComparison.OrdinalIgnoreCase))
                {
                    var tomorrow = today.AddDays(1);
                    query = query.Where(x => x.AppliedDate >= today && x.AppliedDate < tomorrow);
                }
                else if (string.Equals(dateFilter, "week", StringComparison.OrdinalIgnoreCase))
                {
                    var weekStart = today.AddDays(-6);
                    query = query.Where(x => x.AppliedDate >= weekStart);
                }
                else if (string.Equals(dateFilter, "month", StringComparison.OrdinalIgnoreCase))
                {
                    var monthStart = new DateTime(today.Year, today.Month, 1);
                    query = query.Where(x => x.AppliedDate >= monthStart);
                }
            }

            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = search.Trim();
                query = query.Where(x =>
                    x.Name.Contains(term) ||
                    x.Email.Contains(term) ||
                    (x.Job != null && x.Job.JobTitle.Contains(term)));
            }

            query = sortBy.ToLower() switch
            {
                "name" => sortOrder == "asc"
                    ? query.OrderBy(x => x.Name)
                    : query.OrderByDescending(x => x.Name),
                "status" => sortOrder == "asc"
                    ? query.OrderBy(x => x.Status).ThenByDescending(x => x.AppliedDate)
                    : query.OrderByDescending(x => x.Status).ThenByDescending(x => x.AppliedDate),
                _ => sortOrder == "asc"
                    ? query.OrderBy(x => x.AppliedDate)
                    : query.OrderByDescending(x => x.AppliedDate)
            };

            var totalRecords = await query.CountAsync();
            var totalPages = Math.Max(1, (int)Math.Ceiling((double)totalRecords / pageSize));

            var positions = await _context.JobApplications
                .Where(x => !x.IsDeleted && x.Job != null && !string.IsNullOrEmpty(x.Job.JobTitle))
                .Select(x => x.Job.JobTitle)
                .Distinct()
                .OrderBy(t => t)
                .ToListAsync();

            var data = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .Select(x => new
                {
                    x.Id,
                    x.Name,
                    x.Email,
                    x.PhoneNumber,
                    x.Gender,
                    x.TotalExperience,
                    x.CurrentCTC,
                    x.ExpectedCTC,
                    x.NoticePeriod,
                    x.CurrentLocation,
                    JobTitle = x.Job != null ? x.Job.JobTitle : "",
                    x.Status,
                    x.AppliedDate,
                    ResumeViewUrl = $"{Request.Scheme}://{Request.Host}/api/JobApplications/view/{x.Id}",
                    ResumeDownloadUrl = $"{Request.Scheme}://{Request.Host}/api/JobApplications/download/{x.Id}"
                })
                .ToListAsync();

            return Ok(new
            {
                totalRecords,
                pageNumber,
                pageSize,
                totalPages,
                positions,
                data
            });
        }

        // ================= UPDATE STATUS =================
        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateStatusRequest request)
        {
            var application = await _context.JobApplications
                .Include(x => x.Job)
                .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted);

            if (application == null)
                return NotFound(new { message = "Application not found" });

            var normalizedStatus = request.Status?.Trim() ?? string.Empty;
            var statusKey = normalizedStatus.ToLowerInvariant();
            var previousStatusKey = (application.Status ?? string.Empty).Trim().ToLowerInvariant();

            application.Status = normalizedStatus;
            await _context.SaveChangesAsync();

            // ================= CANDIDATE STATUS EMAIL =================
            if (!string.Equals(previousStatusKey, statusKey, StringComparison.Ordinal) &&
                (statusKey == "shortlisted" || statusKey == "rejected"))
            {
                var referenceNumber = CareersEmailTemplateService.BuildApplicationReference(application);
                var jobTitle = string.IsNullOrWhiteSpace(application.Job?.JobTitle)
                    ? "Open Position"
                    : application.Job.JobTitle.Trim();
                var baseUrl = (_config["CareersEmailSettings:PublicBaseUrl"]
                    ?? _config["DemoEmailSettings:PublicBaseUrl"]
                    ?? "https://www.pirnav.com").TrimEnd('/');
                var senderEmail = _config["CareersEmailSettings:SenderEmail"]
                    ?? _config["EmailSettings:SenderEmail"];
                var senderName = _config["CareersEmailSettings:SenderName"] ?? "PIRNAV Careers";
                var replyToEmail = _config["CareersEmailSettings:ReplyToEmail"]
                    ?? _config["EmailSettings:CareersEmail"]
                    ?? _config["EmailSettings:ContactEmail"];

                var renderedMail = statusKey == "shortlisted"
                    ? CareersEmailTemplateService.BuildCandidateShortlistedEmail(
                        application,
                        jobTitle,
                        referenceNumber,
                        baseUrl)
                    : CareersEmailTemplateService.BuildCandidateRejectedEmail(
                        application,
                        jobTitle,
                        referenceNumber,
                        baseUrl);

                try
                {
                    await _emailService.SendEmailAsync(
                        application.Email,
                        renderedMail.Subject,
                        renderedMail.HtmlBody,
                        customSenderEmail: senderEmail,
                        customSenderName: senderName,
                        plainTextBody: renderedMail.TextBody,
                        replyToEmail: replyToEmail);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(
                        ex,
                        "Failed to deliver {Status} email for application {ReferenceNumber}.",
                        statusKey,
                        referenceNumber);
                }
            }

            return Ok(new { message = "Status updated successfully" });
        }






        //===============resume=======================

        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpGet("view/{id}")]
        public async Task<IActionResult> ViewResume(int id, CancellationToken cancellationToken)
        {
            var application = await _context.JobApplications
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

            if (application == null || string.IsNullOrEmpty(application.ResumePath))
                return NotFound();

            var filePath = Path.Combine(
                _environment.WebRootPath ?? "wwwroot",
                application.ResumePath.TrimStart('/'));

            if (!System.IO.File.Exists(filePath))
                return NotFound();

            var extension = Path.GetExtension(filePath).ToLower();

            var contentType = extension switch
            {
                ".pdf" => "application/pdf",
                ".doc" => "application/msword",
                ".docx" => "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                ".jpg" => "image/jpeg",
                ".jpeg" => "image/jpeg",
                ".png" => "image/png",
                _ => "application/octet-stream"
            };

            var fileBytes = await System.IO.File.ReadAllBytesAsync(filePath, cancellationToken);

            //  Opens in browser
            return File(fileBytes, contentType);
        }





        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpGet("download/{id}")]
        public async Task<IActionResult> DownloadResume(int id, CancellationToken cancellationToken)
        {
            var application = await _context.JobApplications
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

            if (application == null || string.IsNullOrEmpty(application.ResumePath))
                return NotFound();

            var filePath = Path.Combine(
                _environment.WebRootPath ?? "wwwroot",
                application.ResumePath.TrimStart('/'));

            if (!System.IO.File.Exists(filePath))
                return NotFound();

            var extension = Path.GetExtension(filePath).ToLower();

            var contentType = extension switch
            {
                ".pdf" => "application/pdf",
                ".doc" => "application/msword",
                ".docx" => "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                ".jpg" => "image/jpeg",
                ".jpeg" => "image/jpeg",
                ".png" => "image/png",
                _ => "application/octet-stream"
            };

            var fileBytes = await System.IO.File.ReadAllBytesAsync(filePath, cancellationToken);

            var fileName = Path.GetFileName(filePath);
            return File(fileBytes, "application/octet-stream", fileName);
        }



        // ================= DELETE =================
        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(int id)
        {
            var application = await _context.JobApplications.FindAsync(id);

            if (application == null || application.IsDeleted)
                return NotFound(new { message = "Application not found" });


            application.IsDeleted = true; // ✅ soft delete

            await _context.SaveChangesAsync();

            return Ok(new { message = "Deleted successfully" });
        }

        // ================= DASHBOARD =================
        [Authorize(Roles = "Admin,SuperAdmin")]
        [HttpGet("dashboard")]
        public async Task<IActionResult> Dashboard(CancellationToken cancellationToken)
        {
            var grouped = await _context.JobApplications
                .AsNoTracking()
                .Where(x => !x.IsDeleted)
                .GroupBy(x => x.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() })
                .ToListAsync(cancellationToken);

            var total = grouped.Sum(g => g.Count);
            int CountFor(string status) => grouped.FirstOrDefault(g => g.Status == status)?.Count ?? 0;

            return Ok(new
            {
                total,
                pending = CountFor("Pending"),
                reviewed = CountFor("Reviewed"),
                shortlisted = CountFor("Shortlisted"),
                rejected = CountFor("Rejected"),
                selected = CountFor("Selected")
            });
        }
    }
}
