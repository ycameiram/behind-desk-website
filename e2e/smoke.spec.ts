import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/employer-of-record",
  "/talent-solutions",
  "/ai-automation",
  "/about",
  "/insights",
  "/contact",
  "/privacy",
  "/security",
  "/terms",
  "/styleguide",
];

for (const route of routes) {
  test(`${route} renders one h1 and has no axe violations`, async ({ page }) => {
    // Reduced motion: scroll reveals render instantly, so axe scans the
    // settled page instead of elements mid-animation.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("skip link moves focus to main content", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Keyboard navigation is desktop-only");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("legacy .html URLs redirect permanently", async ({ request }) => {
  const cases: [string, string][] = [
    ["/index.html", "/"],
    ["/privacy.html", "/privacy"],
    ["/security.html", "/security"],
    ["/terms.html", "/terms"],
    ["/onboarding.html", "/employer-of-record"],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers()["location"], "http://x").pathname).toBe(to);
  }
});
