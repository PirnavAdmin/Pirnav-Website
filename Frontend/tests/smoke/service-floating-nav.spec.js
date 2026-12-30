import { test, expect } from "@playwright/test";

test.describe("ServiceFloatingNav", () => {
  test("replaces secondary sticky subnav and navigates sections on desktop", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/services/software-development", {
      waitUntil: "domcontentloaded",
    });

    // Secondary sticky subnav must not exist
    await expect(page.locator(".sd-subnav, .sdl-subnav")).toHaveCount(0);

    // Dock is hidden at top of hero, visible once scrolled into content
    const dock = page.locator(".sfn-dock-wrap");
    await expect(dock).toHaveCount(1);
    await expect(dock).toHaveClass(/is-hidden/);

    await page.evaluate(() => window.scrollTo(0, 420));
    await expect(dock).toHaveClass(/is-visible/);
    await expect(dock.locator(".sfn-capsule--expanded")).toBeVisible();

    // Clicking a section updates active state
    const processBtn = dock.locator(".sfn-nav-item", { hasText: "Process" });
    await processBtn.click();
    await expect(processBtn).toHaveAttribute("aria-current", "location");

    // Collapse & re-expand on desktop
    await dock.locator(".sfn-toggle-btn").click();
    await expect(dock.locator(".sfn-capsule--collapsed")).toBeVisible();
    await dock.locator(".sfn-collapsed-trigger").click();
    await expect(dock.locator(".sfn-capsule--expanded")).toBeVisible();

    // Footer awareness hides the dock
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight)
    );
    await expect(dock).toHaveClass(/is-hidden/);

    // No horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
    expect(errors).toEqual([]);
  });

  test("defaults to collapsed capsule on mobile and supports expand + Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services/oracle-solutions", {
      waitUntil: "domcontentloaded",
    });

    await page.evaluate(() => window.scrollTo(0, 420));
    const dock = page.locator(".sfn-dock-wrap");
    await expect(dock).toHaveClass(/is-visible/);
    await expect(dock.locator(".sfn-capsule--collapsed")).toBeVisible();

    // Expand mobile menu & close with Escape
    await dock.locator(".sfn-collapsed-trigger").click();
    await expect(dock.locator("#sfn-mobile-menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dock.locator("#sfn-mobile-menu")).toHaveCount(0);

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test("does not render on non-service routes", async ({ page }) => {
    await page.goto("/products", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".sfn-dock-wrap")).toHaveCount(0);
  });
});
