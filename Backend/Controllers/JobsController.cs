using System.Linq.Expressions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Pirnav.API.DTOs;
using Pirnav.API.Models;

namespace Pirnav.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobsController : ControllerBase
    {
        private readonly AppDbContext _context;

        private static readonly Expression<Func<Job, JobResponseDto>> ToResponseProjection = j => new JobResponseDto
        {
            Id = j.Id,
            JobTitle = j.JobTitle ?? string.Empty,
            Department = j.Department ?? string.Empty,
            WorkLocation = j.WorkLocation ?? string.Empty,
            JobType = j.JobType ?? string.Empty,
            Status = j.Status ?? string.Empty,
            Experience = j.Experience ?? string.Empty,
            CTC = j.CTC ?? string.Empty,
            HighestQualification = j.HighestQualification ?? string.Empty,
            JobDescription = j.JobDescription ?? string.Empty,
            KeyResponsibilities = j.KeyResponsibilities ?? string.Empty,
            MandatorySkills = j.MandatorySkills ?? string.Empty,
            ApplicationDeadline = j.ApplicationDeadline,
            CreatedDate = j.CreatedDate ?? DateTime.UtcNow
        };

        public JobsController(AppDbContext context)
        {
            _context = context;
        }

        private static JobResponseDto MapToResponse(Job j) => new()
        {
            Id = j.Id,
            JobTitle = j.JobTitle ?? string.Empty,
            Department = j.Department ?? string.Empty,
            WorkLocation = j.WorkLocation ?? string.Empty,
            JobType = j.JobType ?? string.Empty,
            Status = j.Status ?? string.Empty,
            Experience = j.Experience ?? string.Empty,
            CTC = j.CTC ?? string.Empty,
            HighestQualification = j.HighestQualification ?? string.Empty,
            JobDescription = j.JobDescription ?? string.Empty,
            KeyResponsibilities = j.KeyResponsibilities ?? string.Empty,
            MandatorySkills = j.MandatorySkills ?? string.Empty,
            ApplicationDeadline = j.ApplicationDeadline,
            CreatedDate = j.CreatedDate ?? DateTime.UtcNow
        };

        // ================= ADMIN =================

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpGet]
        public IActionResult GetAll()
        {
            var jobs = _context.Jobs
                .OrderByDescending(j => j.CreatedDate)
                .Select(ToResponseProjection)
                .ToList();

            return Ok(jobs);
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpPost]
        public IActionResult Create(JobCreateDto dto)
        {
            var normalizedStatus = (dto.Status ?? "draft").Trim().ToLowerInvariant();
            var job = new Job
            {
                JobTitle = dto.JobTitle.Trim(),
                Department = dto.Department?.Trim() ?? string.Empty,
                WorkLocation = dto.WorkLocation.Trim(),
                JobType = dto.JobType.Trim().ToLowerInvariant(),
                Status = normalizedStatus,
                Experience = dto.Experience.Trim(),
                CTC = dto.CTC?.Trim() ?? string.Empty,
                HighestQualification = dto.HighestQualification?.Trim() ?? string.Empty,
                JobDescription = dto.JobDescription.Trim(),
                KeyResponsibilities = dto.KeyResponsibilities?.Trim() ?? string.Empty,
                MandatorySkills = dto.MandatorySkills.Trim(),
                ApplicationDeadline = dto.ApplicationDeadline,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };

            _context.Jobs.Add(job);
            _context.SaveChanges();

            return Ok(new
            {
                success = true,
                message = normalizedStatus == "draft" ? "Job saved as draft" : "Job published successfully",
                data = MapToResponse(job)
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpPut("{id}")]
        public IActionResult Update(int id, JobUpdateDto dto)
        {
            var job = _context.Jobs.FirstOrDefault(x => x.Id == id);

            if (job == null)
                return NotFound(new { message = "Job not found" });

            var normalizedStatus = (dto.Status ?? "open").Trim().ToLowerInvariant();
            job.JobTitle = dto.JobTitle.Trim();
            job.Department = dto.Department?.Trim() ?? string.Empty;
            job.WorkLocation = dto.WorkLocation.Trim();
            job.JobType = dto.JobType.Trim().ToLowerInvariant();
            job.Status = normalizedStatus;
            job.Experience = dto.Experience.Trim();
            job.CTC = dto.CTC?.Trim() ?? string.Empty;
            job.HighestQualification = dto.HighestQualification?.Trim() ?? string.Empty;
            job.JobDescription = dto.JobDescription.Trim();
            job.KeyResponsibilities = dto.KeyResponsibilities?.Trim() ?? string.Empty;
            job.MandatorySkills = dto.MandatorySkills.Trim();
            job.ApplicationDeadline = dto.ApplicationDeadline;
            job.IsActive = true;

            _context.SaveChanges();

            return Ok(new
            {
                success = true,
                message = normalizedStatus == "draft" ? "Job updated as draft" : "Job updated successfully",
                data = MapToResponse(job)
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var job = _context.Jobs.Find(id);

            if (job == null)
                return NotFound(new { message = "Job not found" });

            _context.Jobs.Remove(job);
            _context.SaveChanges();

            return Ok(new
            {
                success = true,
                message = "Job deleted successfully"
            });
        }

        // ================= PUBLIC =================

        [AllowAnonymous]
        [HttpGet("public")]
        public IActionResult GetPublicJobs()
        {
            var jobs = _context.Jobs
                .Where(x => x.Status == "open" && x.IsActive == true)
                .OrderByDescending(x => x.CreatedDate)
                .Select(ToResponseProjection)
                .ToList();

            return Ok(jobs);
        }

        [AllowAnonymous]
        [HttpGet("public/{id}")]
        public IActionResult GetPublicJobById(int id)
        {
            var job = _context.Jobs
                .Where(x => x.Id == id && x.Status == "open" && x.IsActive == true)
                .Select(ToResponseProjection)
                .FirstOrDefault();

            if (job == null)
                return NotFound(new { message = "Job not found" });

            return Ok(job);
        }
    }
}
