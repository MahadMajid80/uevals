import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";

const PAGES = [
  "/",
  "/services/",
  "/services/new-strata-plans/",
  "/services/strata-plans-of-subdivision/",
  "/services/community-title-plans/",
  "/services/unit-entitlement-reallocation/",
  "/qualified-valuer/",
  "/unit-entitlements-explained/",
  "/about/",
  "/testimonials/",
  "/contact-us/",
  "/privacy/",
];
const OUTBOX = path.resolve(process.env.MAIL_MOCK_DIR || ".mail-outbox");

test.describe("SEO rules on every page", () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const p of PAGES) {
    test(`${p}: one H1, unique title and description, canonical, valid JSON-LD, no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(p);
      expect(res!.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title.length).toBeLessThanOrEqual(60);
      expect(titles.has(title)).toBe(false);
      titles.add(title);
      const desc = (await page.locator('meta[name="description"]').getAttribute("content"))!;
      expect(desc.length).toBeGreaterThanOrEqual(110);
      expect(desc.length).toBeLessThanOrEqual(170);
      expect(descriptions.has(desc)).toBe(false);
      descriptions.add(desc);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p.replace(/\//g, "\\/")}$`));
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThanOrEqual(2);
      for (const b of blocks) expect(() => JSON.parse(b)).not.toThrow();
      const imgsWithoutAlt = await page.locator("img:not([alt])").count();
      expect(imgsWithoutAlt).toBe(0);
      await page.waitForTimeout(300);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("accessibility (WCAG 2.2 AA)", () => {
  for (const p of PAGES) {
    test(`${p} has no axe violations`, async ({ page }) => {
      await page.goto(p);
      await page.waitForTimeout(1600); // let the hero animation settle
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
});

test("old WordPress addresses redirect permanently", async ({ request }) => {
  for (const [from, to] of [
    ["/warning/", "/qualified-valuer/"],
    ["/testimonial/", "/testimonials/"],
  ]) {
    const r = await request.get(from, { maxRedirects: 0 });
    expect([301, 308]).toContain(r.status());
    expect(r.headers()["location"]).toContain(to);
  }
});

test("sitemap lists indexable pages only, robots.txt is served", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of PAGES) expect(xml).toContain(`${p}</loc>`);
  expect(xml).not.toContain("thank-you");
  expect((await request.get("/robots.txt")).status()).toBe(200);
});

test("desktop: Services opens on hover, closes on leave, and lists the four services", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about/");
  const toggle = page.getByRole("button", { name: "Services" });
  await toggle.hover();
  const panel = page.locator("#nav-services");
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("link")).toHaveCount(5);
  await page.mouse.move(700, 700);
  await expect(panel).toBeHidden();
  await toggle.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("mobile: menu opens, Services folds out, navigation closes it at the top of the new page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  await dialog.locator("summary", { hasText: "Services" }).click();
  await dialog.getByRole("link", { name: "Community Title Plans" }).click();
  await expect(page).toHaveURL(/\/services\/community-title-plans\/$/);
  await expect(dialog).toBeHidden();
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);
  // On a services page the Services section opens itself.
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(dialog.locator("details", { hasText: "Services" })).toHaveAttribute("open", "");
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(390);
});

test.describe("enquiry form", () => {
  test.beforeEach(async () => {
    await rm(OUTBOX, { recursive: true, force: true });
  });

  test("shows a focused error summary for missing fields", async ({ page }) => {
    await page.goto("/contact-us/");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const alert = page.locator(".form-alert");
    await expect(alert).toContainText("There are problems with 5 fields");
    await alert.getByRole("link", { name: "Enter your name." }).click();
    await expect(page.getByLabel("Your name (required)")).toBeFocused();
  });

  test("email address is required", async ({ page }) => {
    await page.goto("/contact-us/");
    await page.getByLabel("Your name (required)").fill("Sam Surveyor");
    await page.getByLabel("Phone (required)").fill("0400 000 000");
    await page.getByLabel("Call me back").check();
    await page.getByLabel("Valuer's Certificate for a new strata plan").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator(".form-alert")).toContainText("Enter your email address.");
  });

  test("delivers a complete enquiry with the right subject, Reply-To and fields", async ({ page }) => {
    await page.goto("/contact-us/");
    await page.getByLabel("Your name (required)").fill("Jordan Developer");
    await page.getByLabel("Phone (required)").fill("02 9000 0000");
    await page.getByLabel("Email (required)").fill("jordan@example.com");
    await page.getByLabel("Email me back").check();
    await page.getByLabel("Valuer's Certificate for a strata plan of subdivision").check();
    await page.getByLabel("Strata plan number or property address").fill("SP 12345");
    await page.getByLabel("Anything else we should know?").fill("Two new lots from common property.\nNeed it by Friday.");
    await page.waitForTimeout(2700);
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const done = page.getByRole("heading", { name: "Thank you, we have your enquiry" });
    await expect(done).toBeVisible();
    await expect(done).toBeFocused();
    const files = (await readdir(OUTBOX)).filter((f) => f.endsWith(".json"));
    expect(files).toHaveLength(1);
    const mail = JSON.parse(await readFile(path.join(OUTBOX, files[0]), "utf8"));
    expect(mail.to).toEqual(["enquiries@example.test"]);
    expect(mail.replyTo).toBe("jordan@example.com");
    expect(mail.subject).toBe("Website enquiry: Valuer's Certificate for a strata plan of subdivision (Jordan Developer)");
    expect(mail.text).toContain("Plan number or address: SP 12345");
    expect(mail.text).toContain("Reply by: Email me back");
    expect(mail.html).not.toContain("<script");
  });

  test("a filled honeypot looks successful but sends nothing", async ({ request }) => {
    const r = await request.post("/api/enquiry/", {
      data: { name: "Bot", phone: "0400000000", email: "bot@example.com", preference: "call", type: "other", company_website: "http://spam.test", startedAt: Date.now() - 10000 },
    });
    expect((await r.json()).ok).toBe(true);
    await expect(readdir(OUTBOX)).rejects.toThrow();
  });

  test("works without JavaScript: posts and lands on the thank-you page", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/contact-us/");
    await page.getByLabel("Your name (required)").fill("No Script");
    await page.getByLabel("Phone (required)").fill("0400 111 222");
    await page.getByLabel("Email (required)").fill("noscript@example.com");
    await page.getByLabel("Call me back").check();
    await page.getByLabel("Another valuation question").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page).toHaveURL(/\/contact-us\/thank-you\/$/);
    await expect(page.locator("h1")).toHaveText("Thank you, we have your enquiry");
    await ctx.close();
  });
});
