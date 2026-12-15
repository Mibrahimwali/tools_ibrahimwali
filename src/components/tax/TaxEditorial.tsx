import {
  COUNTRIES,
  REVIEWED,
  countryForTool,
  incomeSlug,
  salesSlug,
  businessPath,
} from "../../data/countries";
import { money } from "../../lib/tax";
export default function TaxEditorial({ slug }: { slug: string }) {
  const c = countryForTool(slug);
  if (!c) return null;
  const income = slug === incomeSlug(c),
    source = income ? c.incomeSource : c.salesSource;
  return (
    <section
      className="content-section tax-editorial"
      aria-label="Tax scope and official references"
    >
      <div className="tax-scope">
        <span className="eyebrow">Know what this number means</span>
        <h2>
          {income
            ? "The year. The basis. The boundaries."
            : "The right rate starts with the right question."}
        </h2>
        <p>{income ? c.incomeNote : c.salesNote}</p>
        {income && (
          <p>
            <strong>Not included:</strong> {c.excluded}
          </p>
        )}
        <p className="helper">
          Reference review: <time dateTime={REVIEWED}>15 December 2026</time>.{" "}
          {income ? `Published period: ${c.year}. ` : ""}A reference review is
          not a guarantee that a rule has not changed. This is a planning tool,
          not a filing service or individualized advice.
        </p>
        <a
          className="text-link"
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {source.title} ↗
        </a>
      </div>
      {income && c.brackets.length > 1 && (
        <div className="tax-table-wrap">
          <table>
            <caption>
              {c.year} · {c.profile}
            </caption>
            <thead>
              <tr>
                <th scope="col">Annual taxable band ({c.currency})</th>
                <th scope="col">Rate</th>
              </tr>
            </thead>
            <tbody>
              {c.brackets.map((b, i) => (
                <tr key={i}>
                  <th scope="row">
                    {money(i ? c.brackets[i - 1].upTo : 0, c)}{" "}
                    {Number.isFinite(b.upTo)
                      ? `to ${money(b.upTo, c)}`
                      : "and above"}
                  </th>
                  <td>{b.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="helper">
            Thresholds delimit bands; they are not amounts to deduct from gross
            salary. The calculator shows separately any included rebate or
            additional levy.
          </p>
        </div>
      )}
      {income && c.model === "germany" && (
        <div className="note">
          <h3>The German formula</h3>
          <p>
            Let x be whole-euro taxable income. Up to €12,348, tax is zero. For
            x up to €17,799, y = (x − 12,348) / 10,000 and tax = (914.51y +
            1,400)y. Up to €69,878, z = (x − 17,799) / 10,000 and tax = (173.10z
            + 2,397)z + 1,034.87. The upper formulas are 0.42x − 11,135.63 up to
            €277,825 and 0.45x − 19,470.38 above it. Round the result down to
            whole euros.
          </p>
        </div>
      )}
      {!income && (
        <div className="tax-table-wrap">
          <table>
            <caption>
              {c.name} {c.salesName}: presets, not automatic classification
            </caption>
            <thead>
              <tr>
                <th scope="col">Rate or location</th>
                <th scope="col">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {c.salesRates.map((r, i) => (
                <tr key={i}>
                  <th scope="row">{r.label}</th>
                  <td>{r.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <nav className="tax-next" aria-label="More for this country">
        <a href={`/${income ? salesSlug(c) : incomeSlug(c)}`}>
          {income ? c.salesName : "Income tax"} calculator →
        </a>
        <a href={businessPath(c)}>Starting a business in {c.name} →</a>
        <a href="/category/tax">Explore all {COUNTRIES.length} countries →</a>
      </nav>
    </section>
  );
}
