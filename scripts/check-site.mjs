import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import {
  PAGES,
  TOOLS,
  GUIDES,
  COUNTRIES,
  REVIEWED,
} from "../.ssr/entry-server.js";
const dist = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../dist",
);
const files = new Set(PAGES.map((p) => p.path));
files.add("/404");
const asset = (href) => {
  const base = href.split(/[?#]/)[0];
  return !base || files.has(base) || fs.existsSync(path.join(dist, base));
};
let checked = 0;
for (const p of PAGES) {
  const html = fs.readFileSync(
    path.join(dist, p.path === "/" ? "index.html" : p.path.slice(1) + ".html"),
    "utf8",
  );
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    `${p.path}: expected one h1`,
  );
  assert.equal(
    (html.match(/rel="canonical"/g) || []).length,
    1,
    `${p.path}: expected one canonical`,
  );
  assert(
    html.includes(`href="https://tools.ibrahimwali.com${p.path}"`),
    `${p.path}: canonical missing`,
  );
  assert(
    html.includes('<meta name="description"'),
    `${p.path}: description missing`,
  );
  assert(!html.includes("<!--app-->"));
  const json = html.match(
    /<script type="application\/ld\+json">(.*?)<\/script>/s,
  );
  assert(json, `${p.path}: schema missing`);
  JSON.parse(json[1]);
  for (const match of html.matchAll(/(?:href|src)="(\/[^" ]*)"/g)) {
    const href = match[1];
    assert(asset(href), `${p.path}: broken local URL ${href}`);
    checked++;
  }
  if (p.path.startsWith("/blog/"))
    assert(
      html.includes("What to check before you finish"),
      `${p.path}: missing article body`,
    );
}
for (const t of TOOLS) {
  assert(
    GUIDES.some((g) => g.toolSlug === t.slug),
    `${t.slug} lacks a guide`,
  );
  for (const slug of t.related)
    assert(
      TOOLS.some((x) => x.slug === slug),
      `Broken related tool ${slug}`,
    );
}
const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
assert.equal(
  (sitemap.match(/<loc>/g) || []).length,
  PAGES.filter((p) => !p.noindex).length,
);
assert(!sitemap.includes("/search<"));
assert(
  fs
    .readFileSync(path.join(dist, "search.html"), "utf8")
    .includes("noindex,follow"),
);
assert(
  fs
    .readFileSync(path.join(dist, "404.html"), "utf8")
    .includes("noindex,follow"),
);
for (const file of [
  "site-preferences.js",
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
  "search-index.json",
  "feed.xml",
  "og-image.png",
])
  assert(fs.existsSync(path.join(dist, file)), `Missing ${file}`);
console.log(
  `Verified ${PAGES.length} pages, ${TOOLS.length} tools and guides, ${checked} internal references, metadata, and discovery files.`,
);

const bootstrap = fs.readFileSync(
  path.join(dist, "site-preferences.js"),
  "utf8",
);
assert(
  bootstrap.includes("G-PTMKFXTDC8") && bootstrap.includes("z6v4zidf6c"),
  "Missing tools measurement IDs",
);
for (const p of PAGES) {
  const file = p.path === "/" ? "index.html" : p.path.slice(1) + ".html";
  const html = fs.readFileSync(path.join(dist, file), "utf8");
  assert.equal(
    (html.match(/src="\/site-preferences.js"/g) || []).length,
    1,
    "Expected exactly one deferred loader on " + p.path,
  );
  assert(
    html.includes("analytics_storage: 'denied'") ||
      html.includes('analytics_storage: "denied"'),
    "Missing denied consent default on " + p.path,
  );
}

// Country content must remain useful in the first response and AI-readable companions.
for (const c of COUNTRIES) {
  for (const slug of [
    `${c.slug}-income-tax-calculator`,
    `${c.slug}-sales-tax-calculator`,
  ]) {
    const html = fs.readFileSync(path.join(dist, `${slug}.html`), "utf8");
    assert(
      html.includes(c.incomeSource.url.replaceAll("&", "&amp;")) ||
        html.includes(c.salesSource.url.replaceAll("&", "&amp;")),
      `${slug}: static source missing`,
    );
    const md = fs.readFileSync(path.join(dist, `${slug}.md`), "utf8");
    assert(
      md.includes("## Published rate schedules") && md.includes(c.year),
      `${slug}: rate documentation missing`,
    );
    const guide = fs.readFileSync(
      path.join(dist, `blog/${slug}-guide.html`),
      "utf8",
    );
    assert(
      new RegExp(`datetime="${REVIEWED}"`, "i").test(guide),
      `${slug}: visible date mismatch`,
    );
    assert(
      guide.includes(`article:published_time" content="${REVIEWED}"`),
      `${slug}: article date mismatch`,
    );
  }
  const business = fs.readFileSync(
    path.join(dist, `start-business/${c.slug}.html`),
    "utf8",
  );
  assert(
    business.includes("Legal and regulatory resources"),
    `${c.slug}: official legal links missing`,
  );
  assert(
    fs
      .readFileSync(path.join(dist, `start-business/${c.slug}.md`), "utf8")
      .includes("Official legal and regulatory resources"),
  );
}
const countryHub = fs.readFileSync(
  path.join(dist, "category/tax.html"),
  "utf8",
);
const countryGraph = JSON.parse(
  countryHub.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
);
assert.equal(
  countryGraph["@graph"].find((x) => x["@type"] === "ItemList").itemListElement
    .length,
  COUNTRIES.length * 3,
);
console.log(
  "Country sources, tax-year documentation, article dates, legal links, Markdown and complete hub schema verified.",
);
