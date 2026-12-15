/** Read-only public deployment check; full coverage: npm run audit:seo:live -- --all */
import fs from "node:fs/promises";
import { PAGES, SITE_URL } from "../.ssr/entry-server.js";
const base = process.env.SEO_AUDIT_BASE || SITE_URL;
if (!/^https?:\/\//.test(base))
  throw new Error("SEO_AUDIT_BASE must be an HTTP(S) origin.");
const paths = process.argv.includes("--all")
  ? PAGES.map((p) => p.path)
  : [
      "/",
      "/category/tax",
      "/category/ai",
      "/json-formatter",
      "/ai-meeting-minutes-prompt",
      "/pakistan-income-tax-calculator",
      "/start-business/pakistan",
      "/blog/json-formatter-guide",
      "/search",
    ];
const queue = [...paths],
  results = [];
const ua = "Mozilla/5.0 (compatible; IbrahimToolsSEOAudit/1.0)";
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const path = queue.shift();
      try {
        const r = await fetch(base + path, {
            headers: { "User-Agent": ua },
            signal: AbortSignal.timeout(20000),
          }),
          html = await r.text(),
          page = PAGES.find((p) => p.path === path);
        const canonical = html.match(
          /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i,
        )?.[1];
        const robots =
          html.match(
            /<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']+)/i,
          )?.[1] || "";
        const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
        const issues = [];
        if (r.status !== 200) issues.push(`HTTP ${r.status}`);
        if (!title) issues.push("missing title");
        if (!canonical || canonical !== SITE_URL + path)
          issues.push("canonical mismatch");
        if (
          !page?.noindex &&
          /noindex/i.test(robots + " " + r.headers.get("x-robots-tag"))
        )
          issues.push("unexpected noindex");
        if (!/<h1[ >]/i.test(html)) issues.push("no static H1");
        if (!html.includes("application/ld+json"))
          issues.push("no structured data");
        results.push({
          path,
          status: r.status,
          finalUrl: r.url,
          canonical,
          robots,
          title,
          bytes: html.length,
          issues,
        });
      } catch (e) {
        results.push({ path, issues: [e.message] });
      }
    }
  }),
);
const resources = [];
for (const path of [
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
  "/og-image.png",
  "/llms.txt",
  "/llms-full.txt",
]) {
  try {
    const r = await fetch(base + path, { signal: AbortSignal.timeout(20000) });
    resources.push({
      path,
      status: r.status,
      type: r.headers.get("content-type"),
    });
    await r.body?.cancel();
  } catch (e) {
    resources.push({ path, error: e.message });
  }
}
const summary = {
  checkedAt: new Date().toISOString(),
  base,
  pages: results.length,
  failures: results.filter((r) => r.issues.length),
  resources,
};
await fs.mkdir(".qa", { recursive: true });
await fs.writeFile(
  ".qa/live-seo-audit.json",
  JSON.stringify({ ...summary, results }, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
if (summary.failures.length) process.exitCode = 1;
