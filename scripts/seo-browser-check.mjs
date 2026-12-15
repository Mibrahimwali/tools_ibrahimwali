import { chromium, expect } from "@playwright/test";
import { staticServer } from "./serve.mjs";
const server = await staticServer(0),
  base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ javaScriptEnabled: false }),
    page = await context.newPage();
  for (const route of [
    "/",
    "/category/tax",
    "/json-formatter",
    "/ai-meeting-minutes-prompt",
    "/pakistan-income-tax-calculator",
    "/start-business/pakistan",
    "/blog/json-formatter-guide",
  ]) {
    const response = await page.goto(base + route);
    expect(response.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /^index,follow/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://tools.ibrahimwali.com" + route,
    );
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    const responseImage = await context.request.get(
      base + new URL(image).pathname,
    );
    expect(responseImage.status()).toBe(200);
    expect(responseImage.headers()["content-type"]).toBe("image/png");
  }
  await page.goto(base + "/ai-meeting-minutes-prompt");
  await page
    .getByText("Read the complete prompt template", { exact: true })
    .click();
  await expect(page.locator(".tool-reference code")).toContainText(
    "minute-taker",
  );
  await page.goto(base + "/json-formatter");
  await expect(page.locator(".tool-reference code")).toContainText("Ibrahim");
  const search = await page.goto(base + "/search");
  expect(search.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,follow",
  );
  const missing = await page.goto(base + "/seo-not-a-real-page");
  expect(missing.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,follow",
  );
  for (const [route, mime] of [
    ["/favicon.ico", "image/x-icon"],
    ["/favicon-96.png", "image/png"],
    ["/icon-maskable-512.png", "image/png"],
    ["/site.webmanifest", "application/manifest+json"],
    ["/tools.json", "application/json"],
    ["/json-formatter.md", "text/markdown"],
  ]) {
    const response = await context.request.get(base + route);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(mime);
    if (route.endsWith(".md") || route === "/tools.json")
      expect(response.headers()["x-robots-tag"]).toBe("noindex, follow");
  }
  await context.close();
  const interactive = await browser.newPage({
    viewport: { width: 390, height: 900 },
  });
  const errors = [];
  interactive.on("pageerror", (e) => errors.push(e.message));
  interactive.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await interactive.addInitScript(() =>
    localStorage.setItem(
      "mi-tools-consent-v1",
      JSON.stringify({ choice: "denied", time: Date.now() }),
    ),
  );
  for (const route of ["/ai-meeting-minutes-prompt", "/json-formatter"]) {
    await interactive.goto(base + route);
    await interactive
      .locator(".workspace-loading")
      .waitFor({ state: "detached" });
    expect(
      await interactive.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  expect(errors).toEqual([]);
  console.log(
    "SEO browser checks passed: crawler-readable content without JS; OpenGraph image responses; icons and MIME types; intentional noindex/404; mobile layout and hydration.",
  );
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
