import { test, expect } from "@playwright/test";

test.describe("PIRNAV Navigation, ChatWidget & Responsive Layout", () => {
  test.beforeEach(async ({ page }) => {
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

  test("Desktop navbar, footer, PublicNoticeModal, ChatWidget open/close, and zero overflow", async ({
    page,
  }) => {
    await page.goto("/");
    const noticeDialog = page.getByRole("dialog");
    if (await noticeDialog.isVisible({ timeout: 2000 }).catch(() => false)) {
      await noticeDialog.getByRole("checkbox").check();
      await noticeDialog.getByRole("button", { name: /I Agree and Understand/i }).click();
      await expect(noticeDialog).toBeHidden();
    }
    await expect(page.locator("header.navbar")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator("footer .footer-services-col .footer-text-item")).toHaveCount(19);
    await expect(page.locator("footer .footer-services-col .footer-label")).toHaveText(
      "Highlights — Our Services"
    );
    const logoLoaded = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("header.navbar .nav-logo img, footer .footer-logo")];
      return imgs.length === 2 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });
    expect(logoLoaded).toBe(true);

    const chatBtn = page.getByRole("button", { name: /Open AI live chat/i });
    await chatBtn.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: /Close AI live chat/i }).first().click();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });

  test("Mobile 375x812 navigation drawer and zero overflow on / and /about", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    for (const path of ["/", "/about"]) {
      await page.goto(path);
      const noticeDialog = page.getByRole("dialog");
      if (await noticeDialog.isVisible({ timeout: 1500 }).catch(() => false)) {
        await noticeDialog.getByRole("checkbox").check();
        await noticeDialog.getByRole("button", { name: /I Agree and Understand/i }).click();
        await expect(noticeDialog).toBeHidden();
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);

      const menuBtn = page.getByRole("button", { name: /Open navigation menu/i });
      await menuBtn.click();
      await expect(page.locator("body")).toHaveClass(/nav-menu-open/);
      await page.getByRole("button", { name: /Close navigation menu/i }).click();
    }
  });
});
