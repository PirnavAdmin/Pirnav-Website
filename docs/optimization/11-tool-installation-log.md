# 11 — Tool Installation Log

| Tool | Exact Version | Scope | Command Executed | Config / Lockfile Impact |
|---|---|---|---|---|
| **Lighthouse** | `^13.9.1` | `Frontend` `devDependencies` | `npm install -D lighthouse` | `Frontend/package.json`, `Frontend/package-lock.json` |
| **Rollup Plugin Visualizer** | `^7.3.0` | `Frontend` `devDependencies` | `npm install -D rollup-plugin-visualizer` | `Frontend/package.json`, `Frontend/package-lock.json`, `vite.config.js` (`mode === 'analyze'` only) |
| **Playwright (`@playwright/test`)** | `^1.66.1` | `Frontend` `devDependencies` | `npm install -D @playwright/test` + `npx playwright install chromium` | `Frontend/package.json`, `Frontend/package-lock.json`, `playwright.config.js`, `tests/smoke/*`, Chromium `v1260` |
| **`dotnet-counters`** | `11.0.756701` | `Backend` local tool manifest | `dotnet new tool-manifest` + `dotnet tool install dotnet-counters` | `Backend/.config/dotnet-tools.json` |
| **Chrome DevTools MCP** | Not installed | — | — | Marketplace plugin (`chrome-devtools-plugin`) requires UI install; Playwright CDP + Lighthouse used instead |
| **MiniProfiler / k6 / web-vitals / Docker** | Deferred | — | — | Not installed in Phase 02 per phase scope |


## Phase 05A/05B Tooling Check (2026-12-29)
- Verified existing `.NET 9.0.317` SDK, `Microsoft.AspNetCore.App 8.0.30`, `dotnet-counters 11.0.756701` (`Backend/.config/dotnet-tools.json`), and `wsl.exe`.
- Confirmed `mysql`, `mysqld`, `mysqlworkbench`, `docker`, and `k6` are not installed on `PATH`.
- **No new packages or tools were installed** in Phase 05A/05B.


## Phase 05 Backend Test Packages Installed (`Backend.Tests/Pirnav.API.Tests.csproj`)
- `Microsoft.NET.Test.Sdk` (`17.11.1`)
- `Microsoft.AspNetCore.Mvc.Testing` (`8.0.24`)
- `Microsoft.EntityFrameworkCore.InMemory` (`8.0.24`) — mocked HTTP/auth test host only
- `xunit` (`2.9.2`)
- `xunit.runner.visualstudio` (`2.8.2`)
