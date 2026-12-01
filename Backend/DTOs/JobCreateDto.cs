public class JobCreateDto
{
    public string JobTitle { get; set; } = string.Empty;
    public string? Department { get; set; }
    public string WorkLocation { get; set; } = string.Empty;
    public string JobType { get; set; } = string.Empty;
    public string Status { get; set; } = "open";
    public string Experience { get; set; } = string.Empty;
    public string? CTC { get; set; }
    public string? HighestQualification { get; set; }
    public string JobDescription { get; set; } = string.Empty;
    public string? KeyResponsibilities { get; set; }
    public string MandatorySkills { get; set; } = string.Empty;
    public DateTime? ApplicationDeadline { get; set; }
}
