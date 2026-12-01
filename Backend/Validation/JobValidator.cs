using FluentValidation;
using Pirnav.API.DTOs;

namespace Pirnav.API.Validation
{
    internal static class JobValidationRules
    {
        private static readonly HashSet<string> AllowedStatuses = new(StringComparer.OrdinalIgnoreCase)
        {
            "draft",
            "open",
            "closed"
        };

        private static readonly HashSet<string> AllowedJobTypes = new(StringComparer.OrdinalIgnoreCase)
        {
            "full-time",
            "part-time",
            "hybrid",
            "remote",
            "contract",
            "internship"
        };

        public static void Apply<T>(
            AbstractValidator<T> validator,
            Func<T, string?> getJobTitle,
            Func<T, string?> getDepartment,
            Func<T, string?> getWorkLocation,
            Func<T, string?> getJobType,
            Func<T, string?> getStatus,
            Func<T, string?> getExperience,
            Func<T, string?> getCtc,
            Func<T, string?> getJobDescription,
            Func<T, string?> getKeyResponsibilities,
            Func<T, string?> getMandatorySkills)
        {
            validator.RuleFor(x => getJobTitle(x))
                .NotEmpty().WithMessage("Job title is required")
                .Must(v => !string.IsNullOrWhiteSpace(v) && v.Trim().Length >= 3).WithMessage("Job title must be at least 3 characters")
                .MaximumLength(150).WithMessage("Job title cannot exceed 150 characters");

            validator.RuleFor(x => getDepartment(x))
                .MaximumLength(150).WithMessage("Department cannot exceed 150 characters");

            validator.RuleFor(x => getWorkLocation(x))
                .NotEmpty().WithMessage("Work location is required")
                .Must(v => !string.IsNullOrWhiteSpace(v)).WithMessage("Work location is required")
                .MaximumLength(120).WithMessage("Work location cannot exceed 120 characters");

            validator.RuleFor(x => getJobType(x))
                .NotEmpty().WithMessage("Job type is required")
                .Must(v => !string.IsNullOrWhiteSpace(v) && AllowedJobTypes.Contains(v.Trim()))
                .WithMessage("Job type must be Full-time, Part-time, Hybrid, Remote, Contract, or Internship");

            validator.RuleFor(x => getStatus(x))
                .NotEmpty().WithMessage("Status is required")
                .Must(v => !string.IsNullOrWhiteSpace(v) && AllowedStatuses.Contains(v.Trim()))
                .WithMessage("Status must be 'draft', 'open', or 'closed'");

            validator.RuleFor(x => getExperience(x))
                .NotEmpty().WithMessage("Experience is required")
                .Must(v => !string.IsNullOrWhiteSpace(v)).WithMessage("Experience is required")
                .MaximumLength(100).WithMessage("Experience cannot exceed 100 characters");

            validator.RuleFor(x => getCtc(x))
                .MaximumLength(120).WithMessage("Salary range cannot exceed 120 characters");

            validator.RuleFor(x => getJobDescription(x))
                .NotEmpty().WithMessage("Job description is required")
                .Must(v => !string.IsNullOrWhiteSpace(v) && v.Trim().Length >= 20).WithMessage("Job description must be at least 20 characters")
                .MaximumLength(5000).WithMessage("Job description cannot exceed 5000 characters");

            validator.RuleFor(x => getKeyResponsibilities(x))
                .MaximumLength(5000).WithMessage("Key responsibilities cannot exceed 5000 characters");

            validator.RuleFor(x => getMandatorySkills(x))
                .NotEmpty().WithMessage("Required skills are required")
                .Must(v => !string.IsNullOrWhiteSpace(v)).WithMessage("Required skills are required")
                .MaximumLength(1500).WithMessage("Required skills cannot exceed 1500 characters");
        }
    }

    public class JobValidator : AbstractValidator<JobCreateDto>
    {
        public JobValidator()
        {
            JobValidationRules.Apply(
                this,
                x => x.JobTitle,
                x => x.Department,
                x => x.WorkLocation,
                x => x.JobType,
                x => x.Status,
                x => x.Experience,
                x => x.CTC,
                x => x.JobDescription,
                x => x.KeyResponsibilities,
                x => x.MandatorySkills);
        }
    }

    public class JobUpdateValidator : AbstractValidator<JobUpdateDto>
    {
        public JobUpdateValidator()
        {
            JobValidationRules.Apply(
                this,
                x => x.JobTitle,
                x => x.Department,
                x => x.WorkLocation,
                x => x.JobType,
                x => x.Status,
                x => x.Experience,
                x => x.CTC,
                x => x.JobDescription,
                x => x.KeyResponsibilities,
                x => x.MandatorySkills);
        }
    }
}
