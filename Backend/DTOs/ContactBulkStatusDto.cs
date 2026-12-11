namespace Pirnav.API.DTOs
{
    public class ContactBulkStatusDto
    {
        public List<int> Ids { get; set; } = new();
        public string Status { get; set; } = string.Empty;
    }
}
