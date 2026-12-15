/** Deterministic, page-specific PNG previews generated during every production build. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import {
  PAGES,
  TOOLS,
  TOOL_CATEGORIES,
  COUNTRIES,
  SITE_URL,
  socialImagePath,
} from "../.ssr/entry-server.js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
  dist = path.join(root, "dist");
const fonts = ["Manrope-Medium.ttf", "Manrope-Bold.ttf"].map((name) =>
  path.join(root, "scripts/assets", name),
);
const logo = fs
  .readFileSync(path.join(root, "public/brand/logo.png"))
  .toString("base64");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function wrap(text, max = 36) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && `${line} ${word}`.length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}
fs.mkdirSync(path.join(dist, "og"), { recursive: true });
for (const page of PAGES) {
  const tool = TOOLS.find((t) => page.path === `/${t.slug}`),
    c = COUNTRIES.find(
      (c) =>
        page.path.includes(c.slug + "-") ||
        page.path === `/start-business/${c.slug}`,
    );
  const label = tool
    ? TOOL_CATEGORIES[tool.category].label
    : page.path.startsWith("/blog/")
      ? "Practical guide"
      : page.path.startsWith("/start-business/")
        ? "Business field notes"
        : page.path === "/category/tax"
          ? "20 countries / Tax & business"
          : "Useful tools. Clear answers.";
  const title =
    page.path === "/"
      ? "Less busywork. More building."
      : page.path === "/category/tax"
        ? "Tax numbers. Clear next steps."
        : page.title
            .replace(/\s*\| Ibrahim Tools$/, "")
            .replace(/\s*[—|]\s*Free (Online Tool|AI Prompt)$/, "");
  const lines = wrap(title, 35),
    fontSize = lines.length > 3 ? 54 : 64,
    lineHeight = fontSize * 1.17;
  const flag = c
    ? `<image href="data:image/svg+xml;base64,${fs.readFileSync(path.join(root, `public/images/flags/${c.code.toLowerCase()}.svg`)).toString("base64")}" x="1000" y="80" width="120" height="90"/>`
    : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f5f4ee"/><rect x="0" y="0" width="14" height="630" fill="#2c542b"/><circle cx="1130" cy="420" r="195" fill="#eceee5"/><path d="M1000 390h60v-70h60v-70" fill="none" stroke="#d3f56b" stroke-width="24"/><image href="data:image/png;base64,${logo}" x="64" y="48" width="60" height="60"/><text x="144" y="88" font-family="Manrope" font-size="28" fill="#20231e">Ibrahim / tools</text>${flag}<text x="68" y="164" font-family="Manrope" font-size="20" fill="#2c542b">${esc(label)}</text>${lines
    .slice(0, 4)
    .map(
      (line, i) =>
        `<text x="64" y="${254 + i * lineHeight}" font-family="Manrope" font-size="${fontSize}" font-weight="700" letter-spacing="-2" fill="${i === 1 ? "#2c542b" : "#20231e"}">${esc(line)}</text>`,
    )
    .join(
      "",
    )}<path d="M64 520h1072" stroke="#d4d5ca"/><text x="64" y="565" font-family="Manrope" font-size="22" fill="#60655b">${esc(SITE_URL.replace("https://", ""))}</text><text x="1136" y="565" text-anchor="end" font-family="Manrope" font-size="20" fill="#20231e">Free to use · No signup</text></svg>`;
  const renderer = new Resvg(svg, {
    font: {
      loadSystemFonts: false,
      fontFiles: fonts,
      defaultFontFamily: "Manrope",
    },
  });
  if (!renderer.innerBBox()) throw new Error(`No rendered text: ${page.path}`);
  fs.writeFileSync(
    path.join(dist, socialImagePath(page.path).slice(1)),
    renderer.render().asPng(),
  );
  if (page.path === "/") {
    fs.writeFileSync(
      path.join(dist, "og-image.png"),
      renderer.render().asPng(),
    );
    fs.writeFileSync(path.join(dist, "og-image.svg"), svg);
    fs.writeFileSync(
      path.join(root, "public/og-image.png"),
      renderer.render().asPng(),
    );
    fs.writeFileSync(path.join(root, "public/og-image.svg"), svg);
  }
}
console.log(
  `Rendered ${PAGES.length} page-specific 1200 × 630 PNG social previews with bundled Manrope font.`,
);
