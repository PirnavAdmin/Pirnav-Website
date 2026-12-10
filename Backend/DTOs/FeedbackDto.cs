public class FeedbackDto
{
    public int Rating { get; set; }
    public string Comments { get; set; }
    public string Status { get; set; }
}

public class AdminSaveFeedbackDto
{
    public int? FeedbackId { get; set; }
    public int InterviewId { get; set; }
    public string? InterviewStage { get; set; }
    public decimal TechnicalRating { get; set; }
    public decimal ProblemSolvingRating { get; set; }
    public decimal CommunicationRating { get; set; }
    public decimal CulturalFitRating { get; set; }
    public decimal? OverallScore { get; set; }
    public string? KeyStrengths { get; set; }
    public string? AreasForImprovement { get; set; }
    public string? Comments { get; set; }
    public string? Recommendation { get; set; }
    public bool IsDraft { get; set; }
}