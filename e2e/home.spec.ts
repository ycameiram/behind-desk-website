import { expect, test } from "@playwright/test";

/**
 * Homepage smoke: every section renders, nav links resolve, the roadmap
 * works (tabs, steps, Next/Back), the FAQ toggles, no console errors and no
 * horizontal scroll. The axe scan lives in smoke.spec.ts (both projects).
 */

const sectionProbes = [
  "The people and systems behind growing businesses.",
  "Published pricing",
  "One partner for people, employment and systems.",
  "Three distinct service models.",
  "Healthcare and financial roles are non-clinical and administrative",
  "Small enough to know you. Structured enough to trust.",
  "From first call to ongoing support.",
  "No surprises: what it costs, and who does what.",
  "Questions we hear first.",
  "Tell us what you're building.",
];

test("every homepage section renders, with no console errors or x-overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    // Vercel Analytics scripts 404 outside Vercel; ignore resource loads.
    if (m.type() === "error" && !m.text().includes("Failed to load resource")) {
      errors.push(m.text());
    }
  });
  await page.goto("/");
  for (const probe of sectionProbes) {
    await expect(page.getByText(probe).first()).toBeAttached();
  }
  const { scrollW, clientW } = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  expect(scrollW, "no horizontal scroll").toBeLessThanOrEqual(clientW);
  expect(errors).toEqual([]);
});

test("header nav links resolve", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop nav only");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const hrefs = await nav.getByRole("link").evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).pathname));
  expect(hrefs).toEqual([
    "/employer-of-record",
    "/talent-solutions",
    "/ai-automation",
    "/about",
    "/insights",
    "/contact",
  ]);
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("roadmap tabs, steps and Next/Back work", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop stepper; mobile uses the pathway card");
  await page.goto("/");
  const panel = page.locator("#roadmap-panel");
  await page.getByRole("tab", { name: "Outsourcing & talent" }).first().click();
  await expect(panel).toContainText("STEP 1 OF 7");
  await page.getByRole("button", { name: "Step 3 Sourcing & screening" }).click();
  await expect(panel).toContainText("STEP 3 OF 7");
  await panel.getByRole("button", { name: "Next step →" }).last().click();
  await expect(panel).toContainText("STEP 4 OF 7");
  await panel.getByRole("button", { name: "← Back" }).last().click();
  await expect(panel).toContainText("STEP 3 OF 7");
  // Arrow key moves to the next tab and resets to step 1.
  await page.getByRole("tab", { name: "Outsourcing & talent" }).first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(panel).toContainText("STEP 1 OF 8");
});

test("mobile roadmap pathway switcher drives the panel", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile layout only");
  await page.goto("/");
  await page.getByRole("tablist", { name: "Service pathway" }).getByRole("tab", { name: "Talent" }).click();
  await expect(page.locator("#roadmap-panel")).toContainText("STEP 1 OF 7");
});

test("FAQ opens first item by default and toggles", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("button", { name: /difference between EOR and outsourcing/ });
  const second = page.getByRole("button", { name: /monthly fee cover/ });
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "false");
});

test("mobile menu has the six links, no CTA, and restores focus", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile menu only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link")).toHaveCount(6);
  await expect(dialog.getByText("Book a discovery call")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});
