import { LEGAL_RESOURCES } from "../../data/legal-resources";
import { useState } from "react";
import {
  COUNTRIES,
  REVIEWED,
  incomeSlug,
  salesSlug,
} from "../../data/countries";
import { getBusiness, businessSections } from "../../data/business";
import CountryFlag from "./CountryFlag";
import Breadcrumb from "../Breadcrumb";
export default function BusinessPage({ slug }: { slug: string }) {
  const c = COUNTRIES.find((c) => c.slug === slug)!,
    g = getBusiness(slug)!;
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <>
      <Breadcrumb
        items={[
          ["Tax & business", "/category/tax"],
          [`Start a business in ${c.name}`, `/start-business/${c.slug}`],
        ]}
      />
      <article className="business-page">
        <header className="page-heading">
          <div className="country-page-identity">
            <CountryFlag country={c} />
            <span className="eyebrow">Founder field notes / {c.code}</span>
          </div>
          <h1>
            Start a business
            <br />
            in <em>{c.name}.</em>
          </h1>
          <p>{g.intro}</p>
          <p className="helper">
            By <a href="/about">Muhammad Ibrahim</a> · References checked{" "}
            <time dateTime={REVIEWED}>15 December 2026</time>
          </p>
        </header>
        <div className="business-layout">
          <aside className="business-sidebar">
            <span className="eyebrow">Your route to launch</span>
            <nav aria-label="Business guide contents">
              {businessSections(g).map((s, i) => (
                <a key={s.heading} href={`#business-step-${i}`}>
                  0{i + 1} / {s.heading}
                </a>
              ))}
              <a href="#legal-framework">Key legal frameworks</a>
              <a href="#documents">Document checklist</a>
              <a href="#official-resources">Official resources</a>
            </nav>
            <div className="note">
              <h2>Start with the right authority</h2>
              <p>{g.authority}</p>
            </div>
          </aside>
          <div className="business-body">
            {businessSections(g).map((s, i) => (
              <section
                id={`business-step-${i}`}
                className="content-section"
                key={s.heading}
              >
                <span className="eyebrow">
                  0{i + 1} / Practical requirements
                </span>
                <h2>{s.heading}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <section className="content-section" id="legal-framework">
              <span className="eyebrow">Know the framework</span>
              <h2>Key laws and legal requirements</h2>
              <p>
                Use these names to scope your adviser’s brief. The current
                consolidated text, commencement dates and local implementation
                matter; this list is a starting map, not every law that could
                apply.
              </p>
              <ul>
                {g.laws.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <a
                className="text-link"
                href={g.source.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check the official registration guidance ↗
              </a>
              <aside className="tax-hub-note">
                <h3>A detail worth catching early</h3>
                <p>{g.watch}</p>
              </aside>
            </section>
            <section className="content-section" id="documents">
              <span className="eyebrow">Bring the paperwork together</span>
              <h2>Your preparation checklist</h2>
              <p>
                Tick items as you gather them. This checklist stays in memory
                and resets when you leave; do not upload identity documents
                here.
              </p>
              <p role="status" className="helper">
                {checked.length} of {g.documents.length} prepared
              </p>
              <div className="business-checklist">
                {g.documents.map((d) => (
                  <label key={d}>
                    <input
                      type="checkbox"
                      checked={checked.includes(d)}
                      onChange={(e) =>
                        setChecked((items) =>
                          e.target.checked
                            ? [...items, d]
                            : items.filter((x) => x !== d),
                        )
                      }
                    />
                    <span>{d}</span>
                  </label>
                ))}
              </div>
            </section>
            <section className="content-section" id="official-resources">
              <span className="eyebrow">Go directly to the source</span>
              <h2>Official departments and resources</h2>
              <p>
                The links below go to government, tax-authority or public
                investment-agency guidance. We do not sell incorporation
                services or promise an approval time.
              </p>
              <div className="tax-next">
                <a
                  href={g.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {g.source.title} ↗
                </a>
                <a
                  href={c.incomeSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.incomeSource.title} ↗
                </a>
                <a
                  href={c.salesSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.salesSource.title} ↗
                </a>
              </div>
              <nav
                className="tax-next"
                aria-label="Legal and regulatory resources"
              >
                {LEGAL_RESOURCES[slug].map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.title} ↗
                  </a>
                ))}
              </nav>
              <p className="helper">
                Tax-calculator sources cover their stated personal or
                transaction-tax scope; they are not corporate-tax rate guidance.
              </p>
            </section>
            <section className="content-section faq">
              <h2>Questions founders ask</h2>
              <details>
                <summary>
                  Does registering a company give me permission to work in{" "}
                  {c.name}?
                </summary>
                <p>{g.foreign}</p>
              </details>
              <details>
                <summary>
                  Can I start invoicing as soon as the company exists?
                </summary>
                <p>
                  {g.tax} Check operating permissions and invoice rules before
                  collecting payment or tax.
                </p>
              </details>
              <details>
                <summary>What should I ask an adviser before filing?</summary>
                <p>
                  Confirm the legal form, activity permissions, founder
                  residency, current fees, ownership reporting, tax
                  registrations and annual compliance calendar. Ask which local
                  and sector requirements apply to your exact business.
                </p>
              </details>
            </section>
            <nav className="tax-next" aria-label="Country tools">
              <a href={`/${incomeSlug(c)}`}>{c.name} income-tax calculator →</a>
              <a href={`/${salesSlug(c)}`}>
                {c.name} {c.salesName} calculator →
              </a>
              <a href="/category/tax">All country resources →</a>
            </nav>
          </div>
        </div>
      </article>
    </>
  );
}
