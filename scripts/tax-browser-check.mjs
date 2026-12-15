import { chromium, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { COUNTRIES, BUSINESS } from "../.ssr/entry-server.js";
import { staticServer } from "./serve.mjs";
const server = await staticServer(0),
  base = `http://127.0.0.1:${server.address().port}`;
let browser;
const errors = [];
let checked = 0;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  await context.addInitScript(() => {
    localStorage.setItem(
      "mi-tools-consent-v1",
      JSON.stringify({ choice: "denied", time: Date.now() }),
    );
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  const open = async (path) => {
    const response = await page.goto(base + path);
    expect(response.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.locator(".workspace-loading").waitFor({ state: "detached" });
    checked++;
  };
  await open("/category/tax");
  await expect(page.locator(".country-card")).toHaveCount(20);
  await expect(page.locator(".country-card .country-flag")).toHaveCount(20);
  await expect(page.locator(".tax-hero-art img")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".tax-hero-art img")
        .evaluate((img) => img.complete && img.naturalWidth > 0),
    )
    .toBe(true);
  await page.getByLabel("Find a country").fill("PKR");
  await expect(page.locator(".country-card")).toHaveCount(1);
  await page.getByLabel("Find a country").fill("");
  await page.getByLabel("I want to").selectOption("business");
  await expect(page.locator(".country-card nav a")).toHaveCount(20);
  await page.getByLabel("I want to").selectOption("all");
  await fs.mkdir(".qa", { recursive: true });
  await page.screenshot({
    path: ".qa/tax-directory-desktop.png",
    fullPage: true,
  });
  for (const c of COUNTRIES) {
    await open(`/${c.slug}-income-tax-calculator`);
    await expect(
      page.getByRole("img", { name: `${c.name} flag`, exact: true }),
    ).toHaveCount(1);
    await expect
      .poll(() =>
        page
          .locator(".country-page-identity img")
          .evaluate((img) => img.complete && img.naturalWidth > 0),
      )
      .toBe(true);
    await page.getByLabel(c.basis, { exact: true }).fill("100000");
    await expect(page.locator(".tax-big")).toBeVisible();
    await expect(page.getByRole("alert")).toHaveCount(0);
    expect(page.url()).not.toContain("100000");
    expect(
      await page
        .locator(".tax-calculator")
        .evaluate((el) => el.closest('[data-clarity-mask="true"]') !== null),
    ).toBe(true);
    // A monthly amount must use the same annual schedule as its 12-month equivalent.
    await page.getByLabel(c.basis, { exact: true }).fill("60000");
    const annualTax = await page.locator(".tax-big").textContent();
    await page.getByLabel("Income / salary frequency").selectOption("monthly");
    await page
      .getByLabel(c.basis.replace(/^Annual/, "Monthly"), { exact: true })
      .fill("5000");
    await expect(page.locator(".tax-big")).toHaveText(annualTax);
    await expect(page.locator(".tax-inputs")).toContainText(
      "Annual calculation basis:",
    );
    await page.getByLabel("Display results").selectOption("monthly");
    await expect(page.locator(".tax-output .eyebrow")).toContainText(
      "Monthly average",
    );
    await open(`/${c.slug}-sales-tax-calculator`);
    await page.getByLabel(/Tax-exclusive price/).fill("1000");
    await expect(page.locator(".tax-big")).toBeVisible();
    await page.getByLabel("Price basis").selectOption("inclusive");
    await page.getByLabel(/Tax-inclusive price/).fill("1000");
    await expect(page.locator(".tax-big")).toContainText("1,000");
    await page.getByLabel("Rate preset").selectOption("custom");
    await page.getByLabel("Custom tax rate (%)").fill("20");
    await expect(page.locator(".tax-formula")).toContainText("1 + 20/100");
    await open(`/start-business/${c.slug}`);
    await expect(
      page.getByRole("img", { name: `${c.name} flag`, exact: true }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Legal and regulatory resources" })
        .getByRole("link"),
    ).toHaveCount(
      BUSINESS.find((b) => b.country === c.slug)
        ? (await import("../.ssr/entry-server.js")).LEGAL_RESOURCES[c.slug]
            .length
        : 0,
    );
    await page.getByRole("checkbox").first().check();
    await expect(page.getByRole("status")).toContainText("1 of 5");
  }
  // Numeric browser regression: Indian marginal relief, reverse VAT and Quebec precision.
  await open("/india-income-tax-calculator");
  await page
    .getByLabel("Annual total taxable income after eligible deductions")
    .fill("1250000");
  await expect(page.locator(".tax-big")).toContainText("52,000.00");
  await open("/united-kingdom-sales-tax-calculator");
  await page.getByLabel(/Tax-exclusive price/).fill("100");
  await expect(page.locator(".tax-big")).toContainText("120.00");
  await page.getByLabel("Price basis").selectOption("inclusive");
  await page.getByLabel(/Tax-inclusive price/).fill("120");
  await expect(page.locator(".tax-result-grid")).toContainText("100.00");
  await open("/canada-sales-tax-calculator");
  await page.getByLabel("Rate preset").selectOption("10");
  await page.getByLabel(/Tax-exclusive price/).fill("100");
  await expect(page.locator(".tax-big")).toContainText("114.98");
  // Keyboard-visible focus and responsive layouts, including the longest title.
  for (const width of [375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/category/tax",
      "/united-states-income-tax-calculator",
      "/canada-sales-tax-calculator",
      "/united-arab-emirates-income-tax-calculator",
      "/start-business/pakistan",
    ]) {
      await open(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      );
      expect(overflow, `${path} overflows at ${width}`).toBe(false);
      if (width === 390 && path === "/canada-sales-tax-calculator") {
        await page.getByLabel(/Tax-exclusive price/).fill("1000");
        await page.screenshot({
          path: ".qa/canada-sales-tax-mobile.png",
          fullPage: true,
        });
      }
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await open("/germany-income-tax-calculator");
  await page
    .getByLabel("Annual zu versteuerndes Einkommen (taxable income)")
    .fill("50000");
  await expect(page.locator(".tax-big")).toContainText("10,548");
  await page
    .getByRole("button", { name: /dark|light/i })
    .first()
    .click();
  await page.screenshot({ path: ".qa/germany-tax-dark.png", fullPage: true });
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJs.newPage();
  await staticPage.goto(base + "/pakistan-income-tax-calculator");
  await expect(
    staticPage.getByRole("heading", {
      name: "The year. The basis. The boundaries.",
    }),
  ).toBeVisible();
  await expect(
    staticPage.getByRole("link", { name: /FBR — enacted/ }),
  ).toBeVisible();
  await noJs.close();
  expect(errors).toEqual([]);
  console.log(
    `Tax browser QA passed: ${checked} direct-page loads; 20 country sets; six widths; calculator interactions, source content without JavaScript, privacy masking and no runtime errors.`,
  );
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
