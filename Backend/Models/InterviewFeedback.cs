using System.ComponentModel.DataAnnotations.Schema;

namespace Pirnav.API.Models
{
    [Table("InterviewFeedbacks")]
    public class InterviewFeedback
    {
        public int Id { get; set; }

        public int InterviewId { get; set; }

        public int CandidateId { get; set; }

        public int InterviewerId { get; set; }

        public int Rating { get; set; }

        public string Comments { get; set; }

        public string Status { get; set; } // Selected / Rejected / Hold

        public string? AdminDecision { get; set; }

        public decimal? OverallScore { get; set; }

        public decimal? TechnicalRating { get; set; }

        public decimal? ProblemSolvingRating { get; set; }

        public decimal? CommunicationRating { get; set; }

        public decimal? CulturalFitRating { get; set; }

        public string? InterviewStage { get; set; }

        public string? KeyStrengths { get; set; }

        public string? AreasForImprovement { get; set; }

        public string? Recommendation { get; set; }

        public bool IsDraft { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public bool IsDeleted { get; set; } = false;
    }
}