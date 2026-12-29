using System.Net.Http.Headers;
using System.Net.Http.Json;
using Pirnav.API.Models;

public interface IEmsService
{
    Task<bool> SendToEms(JobApplication candidate);
}

public sealed class NoOpEmsService : IEmsService
{
    public int CallCount { get; private set; }

    public Task<bool> SendToEms(JobApplication candidate)
    {
        CallCount++;
        return Task.FromResult(true);
    }
}

public class EmsService : IEmsService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<EmsService> _logger;

    public EmsService(
        HttpClient httpClient,
        IConfiguration configuration,
        ILogger<EmsService> logger)
    {
        _httpClient = httpClient;
        _configuration = configuration;
        _logger = logger;
    }

    // STEP 1: Get Token
    public async Task<string> GetToken()
    {
        var email = _configuration["EmsSettings:Email"];
        var password = _configuration["EmsSettings:Password"];

        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
        {
            throw new InvalidOperationException("EMS integration credentials are not configured.");
        }

        if (_httpClient.BaseAddress == null)
        {
            var baseUrl = _configuration["EmsSettings:BaseUrl"];
            if (string.IsNullOrWhiteSpace(baseUrl))
            {
                throw new InvalidOperationException("EMS integration base URL is not configured.");
            }
            _httpClient.BaseAddress = new Uri(baseUrl);
        }

        var response = await _httpClient.PostAsJsonAsync("api/Admin/login", new
        {
            email,
            password
        });

        if (!response.IsSuccessStatusCode)
        {
            _logger.LogWarning("EMS authentication failed with status {StatusCode}.", (int)response.StatusCode);
            throw new Exception("Failed to authenticate with EMS.");
        }

        var result = await response.Content.ReadFromJsonAsync<LoginResponse>();

        if (result == null || string.IsNullOrEmpty(result.token))
        {
            throw new Exception("Failed to get token from EMS.");
        }

        return result.token;
    }

    // STEP 2: Send Employee
    public async Task<bool> SendToEms(JobApplication candidate)
    {
        var token = await GetToken();

        var emsRequest = new
        {
            employee_Id = "P" + candidate.Id,
            name = candidate.Name,
            department = "IT",
            roleName = "Employee",
            email = candidate.Email,
            ctc = 300000,
            status = "Active",
            joiningDate = DateTime.UtcNow
        };

        using var request = new HttpRequestMessage(HttpMethod.Post, "api/Employees")
        {
            Content = JsonContent.Create(emsRequest)
        };
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);

        var response = await _httpClient.SendAsync(request);
        if (!response.IsSuccessStatusCode)
        {
            _logger.LogWarning("EMS employee sync returned status {StatusCode}.", (int)response.StatusCode);
        }

        return response.IsSuccessStatusCode;
    }
}
