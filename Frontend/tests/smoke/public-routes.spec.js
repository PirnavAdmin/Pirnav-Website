import { test, expect } from "@playwright/test";

const SERVICE_ROUTES = [
  "/services/application-development",
  "/services/testing-automation",
  "/services/maintainance-support",
  "/services/web-development",
  "/services/mobile-app-development",
  "/services/sap-solutions",
  "/services/cloud-solutions",
  "/services/ui-ux-design",
  "/services/ecommerce-solutions",
  "/services/digital-marketing",
  "/services/hr-payroll-solutions",
  "/services/project-management",
  "/services/training-development",
  "/services/oracle-solutions",
  "/services/microsoft-solutions",
  "/services/cyber-security",
  "/services/ai-ml",
  "/services/data-science",
  "/services/professional-services",
];

test.describe("PIRNAV Public Routes Smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("pirnav-public-notice-accepted", "true");
    });
    await page.route("**/api/Jobs/public**", (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: "[]" })
    );
    await page.route("**/api/Chat**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          sessionId: "smoke-session",
          reply: "Hello from PIRNAV Assistant.",
          suggestions: [],
          step: "greeting",
        }),
      })
    );
  });

  test("Home, Products, Services, About, Contact, Careers, Blogs, Legal render cleanly", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");
    const noticeBtn = page.locator(".public-notice-accept-btn, [role='dialog'] button").first();
    if (await noticeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await noticeBtn.click();
    }
    await expect(page.locator("h1").first()).toBeVisible();
    await page.getByRole("button", { name: /Next hero slide/i }).click();

    await page.goto("/products");
    await expect(page.locator("h1").first()).toBeVisible();
    await page.getByRole("tab").nth(1).click();

    await page.goto("/services");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator(".srv-hero-orbit-svg")).toBeVisible();

    await page.goto("/about");
    await expect(page.locator("h1").first()).toBeVisible();
    await page.getByRole("tab", { name: /Automation Testing and QA/i }).click();
    await expect(page.locator(".about-capability-badge")).toContainText(
      "Automation Testing and QA"
    );

    await page.goto("/contact");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("form")).toBeVisible();

    for (const path of ["/careers", "/blogs", "/privacy-policy", "/terms-of-use"]) {
      await page.goto(path);
      await expect(page.locator("h1").first()).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("All 19 service detail routes render H1 with zero runtime errors", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));

    for (const route of SERVICE_ROUTES) {
      await page.goto(route);
      await expect(page.locator("h1").first()).toBeVisible();
    }

    expect(errors).toEqual([]);
  });
});
