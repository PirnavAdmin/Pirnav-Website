using System.Linq.Expressions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Pirnav.API.DTOs;
using Pirnav.API.Models;

namespace Pirnav.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobsController : ControllerBase
    {
        private const string PublicJobsListCacheKey = "jobs:public:list";
        private static readonly TimeSpan PublicJobsCacheTtl = TimeSpan.FromMinutes(2);

        private readonly AppDbContext _context;
        private readonly IMemoryCache _cache;

        private static string GetPublicJobCacheKey(int id) => $"jobs:public:item:{id}";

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

        public JobsController(AppDbContext context, IMemoryCache cache)
        {
            _context = context;
            _cache = cache;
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
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var jobs = await _context.Jobs
                .AsNoTracking()
                .OrderByDescending(j => j.CreatedDate)
                .Select(ToResponseProjection)
                .ToListAsync(cancellationToken);

            return Ok(jobs);
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpPost]
        public async Task<IActionResult> Create(JobCreateDto dto, CancellationToken cancellationToken)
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
            await _context.SaveChangesAsync(cancellationToken);
            _cache.Remove(PublicJobsListCacheKey);
            _cache.Remove(GetPublicJobCacheKey(job.Id));

            return Ok(new
            {
                success = true,
                message = normalizedStatus == "draft" ? "Job saved as draft" : "Job published successfully",
                data = MapToResponse(job)
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, JobUpdateDto dto, CancellationToken cancellationToken)
        {
            var job = await _context.Jobs.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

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

            await _context.SaveChangesAsync(cancellationToken);
            _cache.Remove(PublicJobsListCacheKey);
            _cache.Remove(GetPublicJobCacheKey(id));

            return Ok(new
            {
                success = true,
                message = normalizedStatus == "draft" ? "Job updated as draft" : "Job updated successfully",
                data = MapToResponse(job)
            });
        }

        [Authorize(Roles = "Admin, SuperAdmin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
        {
            var job = await _context.Jobs.FindAsync(new object[] { id }, cancellationToken);

            if (job == null)
                return NotFound(new { message = "Job not found" });

            _context.Jobs.Remove(job);
            await _context.SaveChangesAsync(cancellationToken);
            _cache.Remove(PublicJobsListCacheKey);
            _cache.Remove(GetPublicJobCacheKey(id));

            return Ok(new
            {
                success = true,
                message = "Job deleted successfully"
            });
        }

        // ================= PUBLIC =================

        [AllowAnonymous]
        [HttpGet("public")]
        public async Task<IActionResult> GetPublicJobs(CancellationToken cancellationToken)
        {
            if (_cache.TryGetValue(PublicJobsListCacheKey, out List<JobResponseDto>? cached) && cached != null)
            {
                return Ok(cached);
            }

            var jobs = await _context.Jobs
                .AsNoTracking()
                .Where(x => x.Status == "open" && x.IsActive == true)
                .OrderByDescending(x => x.CreatedDate)
                .Select(ToResponseProjection)
                .ToListAsync(cancellationToken);

            _cache.Set(PublicJobsListCacheKey, jobs, PublicJobsCacheTtl);

            return Ok(jobs);
        }

        [AllowAnonymous]
        [HttpGet("public/{id}")]
        public async Task<IActionResult> GetPublicJobById(int id, CancellationToken cancellationToken)
        {
            var cacheKey = GetPublicJobCacheKey(id);
            if (_cache.TryGetValue(cacheKey, out JobResponseDto? cached) && cached != null)
            {
                return Ok(cached);
            }

            var job = await _context.Jobs
                .AsNoTracking()
                .Where(x => x.Id == id && x.Status == "open" && x.IsActive == true)
                .Select(ToResponseProjection)
                .FirstOrDefaultAsync(cancellationToken);

            if (job == null)
                return NotFound(new { message = "Job not found" });

            _cache.Set(cacheKey, job, PublicJobsCacheTtl);

            return Ok(job);
        }
    }
}
