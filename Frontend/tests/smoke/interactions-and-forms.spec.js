import { test, expect } from "@playwright/test";

test.describe("PIRNAV Interactions, Forms & Navigation Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("pirnav-public-notice-accepted", "true");
    });
    await page.route("**/api/Jobs/public**", (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: "[]" })
    );
  });

  test("Hero carousel and Product Spotlight tab interactions work cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const heroTitle = page.locator("h1.h1-hero-title");
    const firstText = await heroTitle.textContent();
    await page.locator("button[aria-label='Next hero slide']").click();
    await page.waitForTimeout(350);
    const secondText = await heroTitle.textContent();
    expect(secondText).not.toEqual(firstText);

    // Scroll to Product Spotlight and switch tab
    const pulseTab = page.locator("button[role='tab']", { hasText: "PulseLeef" }).first();
    await pulseTab.scrollIntoViewIfNeeded();
    await pulseTab.click();
    await expect(pulseTab).toHaveAttribute("aria-selected", "true");
  });

  test("Contact form client-side validation prevents empty submission without API calls", async ({
    page,
  }) => {
    let contactPostCount = 0;
    await page.route("**/api/Contact**", (route) => {
      contactPostCount++;
      return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/contact", { waitUntil: "networkidle" });

    const submitBtn = page.locator("form button[type='submit']").first();
    await submitBtn.click();
    await page.waitForTimeout(200);
    expect(contactPostCount).toBe(0);
  });

  test("Browser back/forward, direct route refresh, and reduced-motion render cleanly", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.localStorage.setItem("pirnav-public-notice-accepted", "true");
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("h1.h1-hero-title")).toBeVisible();

    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toBeVisible();

    await page.goBack({ waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/$/);

    await page.goForward({ waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/about$/);

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("h1")).toBeVisible();

    await context.close();
  });
});
