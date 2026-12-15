/** Fail the build on crawl, icon, social-preview or machine-content regressions. */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import {
  PAGES,
  TOOLS,
  SITE_URL,
  socialImagePath,
  SEARCH_CRAWLERS,
  getAiPrompt,
} from "../.ssr/entry-server.js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
  dist = path.join(root, "dist");
const read = (file) => fs.readFileSync(path.join(dist, file), "utf8");
const png = (file) => {
  const bytes = fs.readFileSync(path.join(dist, file));
  assert.equal(
    bytes.subarray(0, 8).toString("hex"),
    "89504e470d0a1a0a",
    `${file}: invalid PNG`,
  );
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};
const meta = (html, property) =>
  html.match(
    new RegExp(
      `<meta (?:property|name)="${property.replaceAll(".", "\\.")}" content="([^"]*)"`,
    ),
  )?.[1];
const images = new Set();
for (const p of PAGES) {
  const html = read(p.path === "/" ? "index.html" : p.path.slice(1) + ".html"),
    image = SITE_URL + socialImagePath(p.path);
  assert.equal(meta(html, "og:url"), SITE_URL + p.path);
  assert.equal(meta(html, "og:image"), image);
  assert.equal(meta(html, "og:image:secure_url"), image);
  assert.equal(meta(html, "og:image:type"), "image/png");
  assert.equal(meta(html, "og:image:width"), "1200");
  assert.equal(meta(html, "og:image:height"), "630");
  assert.equal(meta(html, "twitter:image"), image);
  assert(meta(html, "og:image:alt")?.includes("Ibrahim Tools"));
  assert.equal(meta(html, "twitter:card"), "summary_large_image");
  assert.deepEqual(png(socialImagePath(p.path).slice(1)), [1200, 630]);
  assert(!images.has(image), "Duplicate page social image");
  images.add(image);
  assert.equal(
    /noindex/.test(meta(html, "robots")),
    Boolean(p.noindex),
    `${p.path}: unexpected indexing policy`,
  );
  const tool = TOOLS.find((t) => p.path === `/${t.slug}`),
    prompt = tool && getAiPrompt(tool.slug);
  if (prompt) {
    assert(
      html.includes("Read the complete prompt template"),
      `${p.path}: no static prompt`,
    );
    assert(
      read(`${tool.slug}.md`).includes(prompt.template),
      `${p.path}: no machine-readable prompt`,
    );
  }
}
for (const [file, size] of [
  ["favicon-48.png", 48],
  ["favicon-96.png", 96],
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["icon-maskable-512.png", 512],
])
  assert.deepEqual(png(file), [size, size]);
const ico = fs.readFileSync(path.join(dist, "favicon.ico"));
assert.equal(ico.readUInt16LE(0), 0);
assert.equal(ico.readUInt16LE(2), 1);
assert.equal(ico.readUInt16LE(4), 3);
for (let i = 0; i < 3; i++) {
  assert.equal(ico[6 + i * 16], [16, 32, 48][i]);
  const offset = ico.readUInt32LE(6 + i * 16 + 12);
  assert.equal(
    ico.subarray(offset, offset + 8).toString("hex"),
    "89504e470d0a1a0a",
  );
}
const manifest = JSON.parse(read("site.webmanifest"));
assert(manifest.icons.some((i) => i.purpose === "maskable"));
for (const icon of manifest.icons)
  assert(fs.existsSync(path.join(dist, icon.src)));
const robots = read("robots.txt");
for (const bot of SEARCH_CRAWLERS)
  assert(robots.includes(`User-agent: ${bot}\nAllow: /`));
assert(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const sections = ["core", "utilities", "tax", "prompts", "guides", "business"];
const locs = sections.flatMap((s) =>
  [...read(`sitemap-${s}.xml`).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
);
assert.equal(new Set(locs).size, PAGES.filter((p) => !p.noindex).length);
assert.equal(
  locs.length,
  new Set(locs).size,
  "Section sitemaps duplicate pages",
);
assert(!locs.includes(SITE_URL + "/search"));
const catalog = JSON.parse(read("tools.json"));
assert.equal(catalog.tools.length, TOOLS.length);
for (const tool of catalog.tools) {
  assert(tool.url.startsWith(SITE_URL + "/"));
  assert(tool.instructions.length);
  assert(tool.faqs.length);
}
assert(read("llms.txt").includes("/tools.json"));
console.log(
  `SEO verified: ${PAGES.length} page-specific PNG cards; valid ICO/PNG/manifest icons; indexing rules; static prompt content; section sitemaps; AI search crawlers and ${catalog.tools.length} catalog entries.`,
);
