import { test, expect } from "@playwright/test";

test.describe("PIRNAV Admin Auth Guards (Non-Mutating)", () => {
  test("Admin login, forgot-password render and /admin redirects to /admin-login", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/admin-login");
    await expect(page.locator("h1, h2").first()).toContainText(/Admin Login/i);

    await page.goto("/admin-forgot-password");
    await expect(page.locator("h1, h2").first()).toContainText(/Forgot Password/i);

    await page.goto("/admin");
    await page.waitForURL(/\/admin-login/);
    await expect(page.locator("h1, h2").first()).toContainText(/Admin Login/i);

    expect(errors).toEqual([]);
  });
});
