import { useState } from "react";
import {
  COUNTRIES,
  incomeSlug,
  salesSlug,
  businessPath,
} from "../../data/countries";
import { Field } from "../WorkspaceUi";
import CountryFlag from "./CountryFlag";
import Breadcrumb from "../Breadcrumb";
export default function CountryDirectory() {
  const [query, setQuery] = useState(""),
    [region, setRegion] = useState("all"),
    [kind, setKind] = useState("all");
  const countries = COUNTRIES.filter(
    (c) =>
      (region === "all" || region === c.region) &&
      `${c.name} ${c.code} ${c.currency} ${c.salesName}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Breadcrumb items={[["Tax & business", "/category/tax"]]} />
      <section className="page-heading tax-heading">
        <div className="tax-hero-copy">
          <span className="eyebrow">
            20 countries. One useful starting point.
          </span>
          <h1>
            Tax numbers.
            <br />
            <em>Clear next steps.</em>
          </h1>
          <p>
            Estimate personal income tax, check a tax-inclusive price, or find
            the official route to starting a business. Choose a country, see
            exactly what is covered, and follow the sources.
          </p>
          <div className="tax-trust">
            <span>20 income-tax calculators</span>
            <span>20 sales-tax / VAT / GST calculators</span>
            <span>20 business guides</span>
          </div>
        </div>
        <figure className="tax-hero-art">
          <img
            src="/images/tax/global-tax-planning.webp"
            srcSet="/images/tax/global-tax-planning-small.webp 600w, /images/tax/global-tax-planning.webp 1200w"
            sizes="(max-width: 860px) 90vw, 44vw"
            alt="Sculptural globe, calculator and paper steps illustrating clear global tax planning"
            width={1200}
            height={800}
            loading="eager"
            decoding="async"
          />
          <figcaption>Plan with context. Move with clarity.</figcaption>
        </figure>
      </section>
      <aside className="tax-hub-note">
        <strong>Compare scope before comparing countries.</strong>
        <p>
          Each income calculator uses its stated tax year and taxable-income
          basis. Federal-only estimates, regional exclusions and historical
          schedules are labeled. These are not country rankings or complete
          payroll estimates.
        </p>
      </aside>
      <section className="content-section">
        <div className="tax-filters">
          <Field label="Find a country">
            <input
              type="search"
              value={query}
              placeholder="Country, currency or tax type"
              onChange={(e) => setQuery(e.target.value)}
            />
          </Field>
          <Field label="Region">
            <select value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="all">All regions</option>
              {[...new Set(COUNTRIES.map((c) => c.region))].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </Field>
          <Field label="I want to">
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="all">Explore everything</option>
              <option value="income">Estimate income tax</option>
              <option value="sales">Add or remove sales tax</option>
              <option value="business">Start a business</option>
            </select>
          </Field>
        </div>
        <p role="status" className="helper">
          {countries.length} {countries.length === 1 ? "country" : "countries"}{" "}
          · {kind === "all" ? countries.length * 3 : countries.length} resources
        </p>
        <div className="country-grid">
          {countries.map((c) => (
            <article key={c.slug} className="country-card">
              <div className="country-card-meta">
                <CountryFlag country={c} compact />
                <span>
                  {c.region} / {c.currency}
                </span>
              </div>
              <h2>{c.name}</h2>
              <p>{c.year}</p>
              <nav aria-label={`${c.name} resources`}>
                {(kind === "all" || kind === "income") && (
                  <a href={`/${incomeSlug(c)}`}>
                    <span>
                      Income tax<small>{c.profile}</small>
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                )}
                {(kind === "all" || kind === "sales") && (
                  <a href={`/${salesSlug(c)}`}>
                    <span>
                      {c.salesName}
                      <small>Tax-exclusive or tax-inclusive</small>
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                )}
                {(kind === "all" || kind === "business") && (
                  <a href={businessPath(c)}>
                    <span>
                      Start a business
                      <small>Registration, legal checklist & sources</small>
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                )}
              </nav>
            </article>
          ))}
        </div>
        {!countries.length && (
          <div className="note">
            <h2>No matching countries</h2>
            <p>Try a country name, ISO code or currency.</p>
            <button
              className="button secondary"
              onClick={() => {
                setQuery("");
                setRegion("all");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
      <section className="content-section faq">
        <h2>Before you compare</h2>
        <details>
          <summary>Why do the calculators use different tax years?</summary>
          <p>
            A return filed in 2026 can cover 2025 income. Some governments
            publish a schedule for a financial year spanning two calendar years.
            Every page names the modeled period; a review date does not turn a
            historical schedule into current-year law.
          </p>
        </details>
        <details>
          <summary>Are these all the rules for starting a business?</summary>
          <p>
            No. Each guide covers the main registration route, authorities and
            legal frameworks. Sector licences, municipality rules,
            foreign-investment permissions, employment and immigration depend on
            the actual activity and location.
          </p>
        </details>
      </section>
    </>
  );
}
