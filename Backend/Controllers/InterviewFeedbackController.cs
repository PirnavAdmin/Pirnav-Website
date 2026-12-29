using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pirnav.API.Models;
using Pirnav.API.Services;

[Authorize(Roles = "Admin, SuperAdmin")]
[ApiController]
[Route("api/[controller]")]
public class InterviewFeedbackController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IEmsService _emsService;

    public InterviewFeedbackController(AppDbContext context, IEmsService emsService)
    {
        _context = context;
        _emsService = emsService;
    }

    // === GET ALL (Admin)
    [HttpGet("all")]
    public IActionResult GetAllFeedbacks()
    {
        var rows = (from f in _context.InterviewFeedbacks.AsNoTracking()
                    where !f.IsDeleted
                    join i in _context.Interviews.AsNoTracking() on f.InterviewId equals i.Id
                    where !i.IsDeleted && i.Status == InterviewStatus.Completed
                    join a in _context.JobApplications.AsNoTracking() on i.ApplicationId equals a.Id
                    join m in _context.Managers.AsNoTracking() on i.ManagerId equals m.Id
                    select new
                    {
                        f.Id,
                        f.InterviewId,
                        f.CandidateId,
                        CandidateName = a.Name,
                        CandidateEmail = a.Email,
                        CandidatePhone = a.PhoneNumber,
                        jobTitle = a.Job != null ? a.Job.JobTitle : "",
                        managerName = m.Name,
                        managerEmail = m.Email,
                        i.InterviewDate,
                        i.InterviewTime,
                        InterviewMode = i.Mode,
                        f.Rating,
                        f.OverallScore,
                        f.TechnicalRating,
                        f.ProblemSolvingRating,
                        f.CommunicationRating,
                        f.CulturalFitRating,
                        f.InterviewStage,
                        f.KeyStrengths,
                        f.AreasForImprovement,
                        f.Recommendation,
                        f.Comments,
                        InterviewerStatus = f.Status,
                        AdminDecision = f.AdminDecision,
                        f.IsDraft,
                        f.CreatedAt
                    }).ToList();

        var data = rows
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.InterviewId,
                x.CandidateId,
                x.CandidateName,
                x.CandidateEmail,
                x.CandidatePhone,
                x.jobTitle,
                x.managerName,
                x.managerEmail,
                x.InterviewDate,
                InterviewTime = x.InterviewTime.ToString(@"hh\:mm\:ss"),
                x.InterviewMode,
                x.Rating,
                x.OverallScore,
                x.TechnicalRating,
                x.ProblemSolvingRating,
                x.CommunicationRating,
                x.CulturalFitRating,
                InterviewStage = string.IsNullOrWhiteSpace(x.InterviewStage) ? "Technical Round" : x.InterviewStage,
                x.KeyStrengths,
                x.AreasForImprovement,
                x.Recommendation,
                x.Comments,
                x.InterviewerStatus,
                x.AdminDecision,
                x.IsDraft,
                x.CreatedAt
            })
            .ToList();

        return Ok(data);
    }

    private static bool IsPositiveHireDecision(string? status)
    {
        var normalized = (status ?? "").Trim();
        return string.Equals(normalized, "Selected", StringComparison.OrdinalIgnoreCase) ||
               string.Equals(normalized, "Strong Hire", StringComparison.OrdinalIgnoreCase) ||
               string.Equals(normalized, "Hire", StringComparison.OrdinalIgnoreCase);
    }

    // === ADMIN STRUCTURED SAVE / DRAFT
    [HttpPost("admin-save")]
    public async Task<IActionResult> AdminSaveFeedback([FromBody] AdminSaveFeedbackDto dto)
    {
        if (dto == null || dto.InterviewId <= 0)
            return BadRequest(new { message = "Valid InterviewId is required." });

        var interview = await _context.Interviews
            .Include(i => i.Application)
            .FirstOrDefaultAsync(i => i.Id == dto.InterviewId && !i.IsDeleted);

        if (interview == null)
            return NotFound(new { message = "Interview not found." });

        if (interview.Status != InterviewStatus.Completed)
        {
            return BadRequest(new
            {
                message = "This candidate's interview has not been completed yet. Please mark the interview as Completed first."
            });
        }

        if (!dto.IsDraft)
        {
            if (string.IsNullOrWhiteSpace(dto.Comments))
                return BadRequest(new { message = "Interviewer comments are required to submit feedback." });

            if (string.IsNullOrWhiteSpace(dto.Recommendation))
                return BadRequest(new { message = "Recommendation is required to submit feedback." });
        }

        var avgScore = dto.OverallScore ?? Math.Round(
            (dto.TechnicalRating + dto.ProblemSolvingRating + dto.CommunicationRating + dto.CulturalFitRating) / 4m,
            1,
            MidpointRounding.AwayFromZero
        );
        avgScore = Math.Clamp(avgScore, 0m, 5m);
        var roundedRating = (int)Math.Clamp(Math.Round(avgScore, MidpointRounding.AwayFromZero), 1, 5);
        var cleanRecommendation = (dto.Recommendation ?? "").Trim();

        InterviewFeedback? feedback = null;
        if (dto.FeedbackId.HasValue && dto.FeedbackId.Value > 0)
        {
            feedback = await _context.InterviewFeedbacks
                .FirstOrDefaultAsync(f => f.Id == dto.FeedbackId.Value && !f.IsDeleted);
        }

        feedback ??= await _context.InterviewFeedbacks
            .FirstOrDefaultAsync(f => f.InterviewId == dto.InterviewId && !f.IsDeleted);

        var wasAlreadyPositive = feedback != null && !feedback.IsDraft && IsPositiveHireDecision(feedback.AdminDecision);

        if (feedback == null)
        {
            feedback = new InterviewFeedback
            {
                InterviewId = interview.Id,
                CandidateId = interview.ApplicationId,
                InterviewerId = interview.ManagerId,
                CreatedAt = DateTime.UtcNow
            };
            _context.InterviewFeedbacks.Add(feedback);
        }

        feedback.TechnicalRating = dto.TechnicalRating;
        feedback.ProblemSolvingRating = dto.ProblemSolvingRating;
        feedback.CommunicationRating = dto.CommunicationRating;
        feedback.CulturalFitRating = dto.CulturalFitRating;
        feedback.OverallScore = avgScore;
        feedback.Rating = roundedRating;
        feedback.InterviewStage = string.IsNullOrWhiteSpace(dto.InterviewStage) ? "Technical Round" : dto.InterviewStage.Trim();
        feedback.KeyStrengths = dto.KeyStrengths ?? "";
        feedback.AreasForImprovement = dto.AreasForImprovement ?? "";
        feedback.Comments = (dto.Comments ?? "").Trim();
        feedback.Recommendation = cleanRecommendation;
        feedback.IsDraft = dto.IsDraft;

        if (dto.IsDraft)
        {
            feedback.Status = "Draft";
            feedback.AdminDecision ??= "Draft";
        }
        else
        {
            feedback.Status = cleanRecommendation;
            feedback.AdminDecision = cleanRecommendation;
        }

        await _context.SaveChangesAsync();

        if (!dto.IsDraft && !wasAlreadyPositive && IsPositiveHireDecision(cleanRecommendation))
        {
            try
            {
                if (interview.Application != null)
                {
                    await _emsService.SendToEms(interview.Application);
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("EMS ERROR: " + ex.Message);
            }
        }

        return Ok(new
        {
            success = true,
            id = feedback.Id,
            message = dto.IsDraft ? "Feedback draft saved." : "Feedback submitted successfully.",
            overallScore = avgScore,
            isDraft = feedback.IsDraft,
            recommendation = feedback.Recommendation
        });
    }

    // === ADMIN DECISION UPDATE
    [HttpPut("admin-decision/{id}")]
    public async Task<IActionResult> UpdateAdminDecision(int id, [FromBody] UpdateFeedbackStatusDto dto)
    {
        var feedback = _context.InterviewFeedbacks
            .FirstOrDefault(f => f.Id == id && !f.IsDeleted); 

        if (feedback == null)
            return NotFound(new { message = "Feedback not found" });

        if (string.IsNullOrWhiteSpace(dto.Status))
            return BadRequest(new { message = "Status is required" });

        feedback.AdminDecision = dto.Status.Trim();
        feedback.Status = dto.Status.Trim();
        feedback.Recommendation = dto.Status.Trim();
        feedback.IsDraft = false;

        _context.SaveChanges();

        if (IsPositiveHireDecision(dto.Status))
        {
            Console.WriteLine("EMS TRIGGERED BY ADMIN");

            try
            {
                var application = _context.JobApplications
                    .FirstOrDefault(a => a.Id == feedback.CandidateId);

                if (application != null)
                {
                    await _emsService.SendToEms(application);
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("EMS ERROR: " + ex.Message);
            }
        }

        return Ok(new { success = true, message = "Admin decision updated" });
    }

    // === SUBMIT FEEDBACK
    [AllowAnonymous]
    [HttpPost("submit")]
    public async Task<IActionResult> SubmitFeedback([FromQuery] string token, [FromBody] FeedbackDto dto)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(token))
                return BadRequest(new { message = "Token missing" });

            var normalizedToken = token.Trim();

            var interview = await _context.Interviews
                .Where(i => !i.IsDeleted && i.FeedbackToken != null && i.FeedbackToken == normalizedToken)
                .FirstOrDefaultAsync();

            if (interview == null || !string.Equals(interview.FeedbackToken?.Trim(), normalizedToken, StringComparison.Ordinal))
                return BadRequest(new { message = "Invalid interview" });

            if (interview.Status != InterviewStatus.Completed)
                return BadRequest(new { message = "This candidate's interview has not been completed yet." });

            var existing = _context.InterviewFeedbacks
                .FirstOrDefault(f => f.InterviewId == interview.Id && !f.IsDeleted); 

            // UPDATE CASE
            if (existing != null)
            {
                existing.Rating = dto.Rating;
                existing.OverallScore = dto.Rating;
                existing.Comments = dto.Comments;
                existing.Status = dto.Status;
                existing.Recommendation = dto.Status;
                existing.IsDraft = false;
                existing.CreatedAt = DateTime.UtcNow;

                _context.SaveChanges();

                return Ok(new { success = true, message = "Feedback updated" });
            }

            if (string.IsNullOrWhiteSpace(dto.Comments))
                return BadRequest(new { message = "Comments are required" });

            var feedback = new InterviewFeedback
            {
                InterviewId = interview.Id,
                CandidateId = interview.ApplicationId,
                InterviewerId = interview.ManagerId,
                Rating = dto.Rating,
                OverallScore = dto.Rating,
                Comments = dto.Comments,
                Status = dto.Status,
                Recommendation = dto.Status,
                IsDraft = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.InterviewFeedbacks.Add(feedback);
            _context.SaveChanges();

            return Ok(new { success = true });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    // === DELETE (NEW - SOFT DELETE)
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var feedback = await _context.InterviewFeedbacks.FindAsync(id);

        if (feedback == null || feedback.IsDeleted)
            return NotFound(new { message = "Feedback not found" });

        feedback.IsDeleted = true; 

        await _context.SaveChangesAsync();

        return Ok(new { message = "Feedback deleted successfully" });
    }
}