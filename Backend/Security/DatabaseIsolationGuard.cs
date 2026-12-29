using MySqlConnector;

namespace Pirnav.API.Security;

public static class DatabaseIsolationGuard
{
    private static readonly HashSet<string> ApprovedTestDatabases = new(StringComparer.OrdinalIgnoreCase)
    {
        "u819242402_Website_perf",
        "pirnav_perf_test",
        "pirnav_test"
    };

    private static readonly HashSet<string> ProtectedProductionDatabases = new(StringComparer.OrdinalIgnoreCase)
    {
        "u819242402_Website"
    };

    public static void ValidateForNonProduction(string? connectionString, string environmentName)
    {
        if (string.Equals(environmentName, "Production", StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                $"Startup blocked in {environmentName}: ConnectionStrings:DefaultConnection is missing. Configure an approved isolated test database.");
        }

        string? databaseName;
        try
        {
            var builder = new MySqlConnectionStringBuilder(connectionString);
            databaseName = builder.Database?.Trim();
        }
        catch (Exception)
        {
            throw new InvalidOperationException(
                $"Startup blocked in {environmentName}: ConnectionStrings:DefaultConnection is not a valid MySQL connection string.");
        }

        if (string.IsNullOrWhiteSpace(databaseName))
        {
            throw new InvalidOperationException(
                $"Startup blocked in {environmentName}: ConnectionStrings:DefaultConnection must specify an approved isolated test database.");
        }

        if (ProtectedProductionDatabases.Contains(databaseName))
        {
            throw new InvalidOperationException(
                $"Startup blocked in {environmentName}: target database '{databaseName}' is production-sensitive and forbidden in non-production environments.");
        }

        if (!ApprovedTestDatabases.Contains(databaseName))
        {
            throw new InvalidOperationException(
                $"Startup blocked in {environmentName}: target database '{databaseName}' is not in the approved isolated test database allowlist.");
        }
    }
}
