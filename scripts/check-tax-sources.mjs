/** Manual online check; never part of the offline production build. Run after npm run build. */
import fs from "node:fs/promises";
import { COUNTRIES, BUSINESS, LEGAL_RESOURCES } from "../.ssr/entry-server.js";
const sources = [
  ...new Set([
    ...COUNTRIES.flatMap((c) => [c.incomeSource.url, c.salesSource.url]),
    ...BUSINESS.map((g) => g.source.url),
    ...Object.values(LEGAL_RESOURCES)
      .flat()
      .map((s) => s.url),
  ]),
];
const results = [];
const queue = [...sources];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(15000),
          headers: {
            "User-Agent":
              "Mozilla/5.0 (compatible; IbrahimToolsReferenceCheck/1.0)",
          },
        });
        results.push({ url, status: response.status, finalUrl: response.url });
        await response.body?.cancel();
      } catch (error) {
        results.push({ url, error: error.message });
      }
    }
  }),
);
await fs.mkdir(".qa", { recursive: true });
await fs.writeFile(
  ".qa/tax-source-health.json",
  JSON.stringify(results, null, 2),
);
const problems = results.filter((r) => !r.status || r.status >= 400);
console.log(
  `${results.length} references checked. ${results.length - problems.length} returned successful/redirect responses.`,
);
for (const p of problems) console.log(p.status || p.error, p.url);
console.log(
  "Report: .qa/tax-source-health.json. Automated-access restrictions need manual source review; status alone does not validate tax content.",
);
