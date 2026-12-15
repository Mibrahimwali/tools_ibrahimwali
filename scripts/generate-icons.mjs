/** Standards-compliant PNG/ICO icons from the existing brand, with no browser dependency. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const master = path.join(root, "public/brand/icon-source.png");
if (!fs.existsSync(master))
  fs.copyFileSync(path.join(root, "public/icon-512.png"), master);
const source = fs.readFileSync(master).toString("base64");
function png(size, maskable = false) {
  const inset = maskable ? Math.round(size * 0.22) : 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#f5f4ee"/><image href="data:image/png;base64,${source}" x="${inset}" y="${inset}" width="${size - inset * 2}" height="${size - inset * 2}"/></svg>`;
  return new Resvg(svg).render().asPng();
}
for (const [size, name, mask] of [
  [48, "favicon-48.png", false],
  [96, "favicon-96.png", false],
  [180, "apple-touch-icon.png", true],
  [192, "icon-192.png", false],
  [512, "icon-512.png", false],
  [512, "icon-maskable-512.png", true],
])
  fs.writeFileSync(path.join(root, "public", name), png(size, mask));
const sizes = [16, 32, 48],
  images = sizes.map((size) => png(size)),
  header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const p = 6 + i * 16;
  header[p] = size === 256 ? 0 : size;
  header[p + 1] = size === 256 ? 0 : size;
  header.writeUInt16LE(1, p + 4);
  header.writeUInt16LE(32, p + 6);
  header.writeUInt32LE(images[i].length, p + 8);
  header.writeUInt32LE(offset, p + 12);
  offset += images[i].length;
});
fs.writeFileSync(
  path.join(root, "public/favicon.ico"),
  Buffer.concat([header, ...images]),
);
console.log(
  "Generated PNG favicons, multi-size ICO, Apple touch icon and separate maskable app icon.",
);
