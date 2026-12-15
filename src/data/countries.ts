/** Published tax schedules, not payroll withholding tables. Update sources before changing a year. */
export type Source = { title: string; url: string };
export type Bracket = { upTo: number; rate: number };
export type Country = {
  slug: string;
  name: string;
  code: string;
  currency: string;
  region: string;
  year: string;
  profile: string;
  basis: string;
  incomeNote: string;
  excluded: string;
  brackets: Bracket[];
  model?: "germany" | "india" | "japan" | "south-africa";
  maxIncome?: number;
  incomeSource: Source;
  salesName: string;
  salesRates: { label: string; rate: number }[];
  salesNote: string;
  salesSource: Source;
};
export const REVIEWED = "2026-12-15";
const b = (pairs: [number, number][]): Bracket[] =>
  pairs.map(([upTo, rate]) => ({ upTo, rate }));
const r = (...rates: number[]) =>
  rates.map((rate) => ({
    label:
      rate === 0
        ? "Zero-rated (eligible supplies only)"
        : `${rate}% rate — check eligibility`,
    rate,
  }));
const s = (title: string, url: string): Source => ({ title, url });
const eu = s(
  "European Union — national VAT rates",
  "https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/",
);
export const COUNTRIES: Country[] = [
  {
    slug: "united-states",
    name: "United States",
    code: "US",
    currency: "USD",
    region: "Americas",
    year: "2026",
    profile: "Single filer · federal ordinary income",
    basis: "Annual federal taxable income after deductions",
    incomeNote:
      "Use taxable income, not gross salary or adjusted gross income. This is the IRS single-filer ordinary-income schedule, before credits.",
    excluded:
      "State and local income taxes, Social Security, Medicare, AMT, preferential capital-gains rates, tax credits and refund calculations are excluded.",
    brackets: b([
      [12400, 10],
      [50400, 12],
      [105700, 22],
      [201775, 24],
      [256225, 32],
      [640600, 35],
      [Infinity, 37],
    ]),
    incomeSource: s(
      "IRS — 2026 Form 1040-ES, page 10",
      "https://www.irs.gov/pub/irs-pdf/f1040es.pdf",
    ),
    salesName: "Sales tax",
    salesRates: [
      {
        label: "California statewide base — excludes district taxes",
        rate: 7.25,
      },
    ],
    salesNote:
      "There is no single US sales-tax rate. California’s 7.25% is a statewide base, not a nationwide rate or a complete local rate. Enter the destination’s combined state, county and city rate using the custom option. Product taxability, nexus and exemptions require separate checks.",
    salesSource: s(
      "CDTFA — find the applicable sales-tax rate",
      "https://cdtfa.ca.gov/taxes-and-fees/know-your-rate.htm",
    ),
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "GB",
    currency: "GBP",
    region: "Europe",
    year: "2026–27",
    profile: "England, Wales and Northern Ireland · non-savings income",
    basis: "Annual taxable income after personal allowance",
    incomeNote:
      "Deduct your actual personal allowance before entering income. The allowance can taper at higher adjusted net income; this calculator does not work it out. Scotland has different non-savings bands.",
    excluded:
      "Scottish income tax, National Insurance, savings and dividend tax, personal-allowance taper calculations, student loans and tax credits are excluded.",
    brackets: b([
      [37700, 20],
      [125140, 40],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "HMRC — income-tax rates and allowances",
      "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past",
    ),
    salesName: "VAT",
    salesRates: r(20, 5, 0),
    salesNote:
      "The 20% standard rate does not apply to every sale. Reduced and zero-rated supplies have specific conditions; exemption is different from zero rating. Check place-of-supply rules for international services.",
    salesSource: s("HMRC — VAT rates", "https://www.gov.uk/vat-rates"),
  },
  {
    slug: "canada",
    name: "Canada",
    code: "CA",
    currency: "CAD",
    region: "Americas",
    year: "2026",
    profile: "Federal income tax · before credits",
    basis: "Annual federal taxable income after deductions",
    incomeNote:
      "The federal schedule is only one part of Canadian personal income tax. This estimate is before the basic personal amount and other non-refundable credits.",
    excluded:
      "Provincial or territorial income tax, Quebec abatement, CPP/QPP, EI, tax credits and benefit clawbacks are excluded.",
    brackets: b([
      [58523, 14],
      [117045, 20.5],
      [181440, 26],
      [258482, 29],
      [Infinity, 33],
    ]),
    incomeSource: s(
      "CRA — current federal income-tax brackets",
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html",
    ),
    salesName: "GST / HST / PST",
    salesRates: [
      ["Alberta", 5],
      ["British Columbia — GST + PST", 12],
      ["Manitoba — GST + RST", 12],
      ["New Brunswick", 15],
      ["Newfoundland and Labrador", 15],
      ["Northwest Territories", 5],
      ["Nova Scotia", 14],
      ["Nunavut", 5],
      ["Ontario", 13],
      ["Prince Edward Island", 15],
      ["Quebec — GST + QST", 14.975],
      ["Saskatchewan — GST + PST", 11],
      ["Yukon", 5],
    ].map(([label, rate]) => ({ label: String(label), rate: Number(rate) })),
    salesNote:
      "Choose the province or territory determined by the place-of-supply rules, not just your business address. Combined GST/PST or GST/QST presets assume the same price is taxable under both systems. Provincial exemptions can differ.",
    salesSource: s(
      "CRA — GST/HST and provincial rates",
      "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html",
    ),
  },
  {
    slug: "australia",
    name: "Australia",
    code: "AU",
    currency: "AUD",
    region: "Asia Pacific",
    year: "2026–27 (1 July 2026–30 June 2027)",
    profile: "Full-year Australian resident · before offsets",
    basis: "Annual taxable income after deductions",
    incomeNote:
      "The first taxable band uses 15% from 1 July 2026. The tax-free threshold is included in the schedule. Part-year and non-resident rules are not modeled.",
    excluded:
      "Medicare levy and surcharge, HELP repayments, tax offsets, superannuation and non-resident rates are excluded.",
    brackets: b([
      [18200, 0],
      [45000, 15],
      [135000, 30],
      [190000, 37],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "ATO — resident tax rates",
      "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents",
    ),
    salesName: "GST",
    salesRates: r(10, 0),
    salesNote:
      "The standard GST rate is 10%. GST-free supplies and input-taxed supplies are not interchangeable. This price calculator does not determine eligibility for input tax credits.",
    salesSource: s(
      "ATO — how GST works",
      "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/how-gst-works",
    ),
  },
  {
    slug: "germany",
    name: "Germany",
    code: "DE",
    currency: "EUR",
    region: "Europe",
    year: "2026",
    profile: "Single assessment · Einkommensteuer",
    basis: "Annual zu versteuerndes Einkommen (taxable income)",
    incomeNote:
      "Germany uses statutory polynomial formulas rather than flat marginal bands in the progression zones. Taxable income and the resulting income tax are rounded down to whole euros under §32a.",
    excluded:
      "Solidarity surcharge, church tax, social insurance, joint-assessment splitting, trade tax and special tax reductions are excluded.",
    model: "germany",
    brackets: [],
    incomeSource: s(
      "Federal Ministry of Finance — §32a EStG 2026",
      "https://ao.bundesfinanzministerium.de/lsth/2026/A-Einkommensteuergesetz/IV-Tarif-31-34b/Paragraf-32a/inhalt.html",
    ),
    salesName: "VAT / Umsatzsteuer",
    salesRates: r(19, 7, 0),
    salesNote:
      "Use 19% for standard-rated supplies or 7% only where the reduced-rate rules apply. A zero-rate input is for eligible transactions, not a general exemption or small-business determination.",
    salesSource: eu,
  },
  {
    slug: "france",
    name: "France",
    code: "FR",
    currency: "EUR",
    region: "Europe",
    year: "2025 income · assessed in 2026",
    profile: "One tax share · gross progressive scale",
    basis: "Annual net taxable income for one tax share",
    incomeNote:
      "This is the 2026 assessment scale for 2025 income, not a forecast of the tax on 2026 earnings. It applies one part of the quotient familial and reports gross tax before the décote.",
    excluded:
      "Décote, family-share changes and caps, reductions, credits, social charges and high-income contributions are excluded.",
    brackets: b([
      [11600, 0],
      [29579, 11],
      [84577, 30],
      [181917, 41],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "Service Public — income-tax calculation",
      "https://www.service-public.gouv.fr/particuliers/vosdroits/F1419",
    ),
    salesName: "VAT / TVA",
    salesRates: r(20, 10, 5.5, 2.1, 0),
    salesNote:
      "These are mainland France presets. Corsica and overseas territories can follow different rules. The 2.1% super-reduced rate applies only to specified supplies.",
    salesSource: eu,
  },
  {
    slug: "india",
    name: "India",
    code: "IN",
    currency: "INR",
    region: "Asia Pacific",
    year: "FY 2025–26 · AY 2026–27",
    profile: "Resident individual · new regime · ordinary slab income",
    basis: "Annual total taxable income after eligible deductions",
    incomeNote:
      "Includes section 87A rebate up to ₹12 lakh, marginal relief just above that threshold, and 4% health and education cess. Enter income after any eligible salary standard deduction. Special-rate income is not supported.",
    excluded:
      "Old regime, non-resident treatment, special-rate income, surcharge above ₹50 lakh and refund/withholding reconciliation are excluded. This is the stated assessment year, not a future-year forecast.",
    model: "india",
    maxIncome: 5000000,
    brackets: b([
      [400000, 0],
      [800000, 5],
      [1200000, 10],
      [1600000, 15],
      [2000000, 20],
      [2400000, 25],
      [Infinity, 30],
    ]),
    incomeSource: s(
      "Income Tax Department — individual tax computation",
      "https://wm.incometaxindia.gov.in/w/computation-of-tax-for-individual-1",
    ),
    salesName: "GST",
    salesRates: r(18, 5, 40, 0),
    salesNote:
      "Common post-September-2025 GST presets are shown. Classification by HSN/SAC and notification date matters. For an intra-state transaction, the selected combined rate is split between CGST and SGST; it must not be charged twice. Compensation cess and special commodity rules are excluded.",
    salesSource: s(
      "GST Council — September 2025 rate-reform FAQs",
      "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf",
    ),
  },
  {
    slug: "pakistan",
    name: "Pakistan",
    code: "PK",
    currency: "PKR",
    region: "Asia Pacific",
    year: "Tax year 2027 · 1 July 2026–30 June 2027",
    profile: "Salaried individual · ordinary salary slabs",
    basis: "Annual taxable salary income",
    incomeNote:
      "Uses the FBR tax-year-2027 salary schedule, including the additional 29% and 32% bands. Limited to income up to Rs 10 million so high-income surcharge and super-tax treatment are not silently omitted.",
    excluded:
      "Non-salaried business slabs, surcharge above Rs 10 million, super tax, tax credits and withholding reconciliation are excluded. Salary-slab eligibility must be established separately.",
    maxIncome: 10000000,
    brackets: b([
      [600000, 0],
      [1200000, 1],
      [2200000, 11],
      [3200000, 20],
      [4100000, 25],
      [5600000, 29],
      [7000000, 32],
      [Infinity, 35],
    ]),
    incomeSource: s(
      "FBR — enacted Finance Act 2026 withholding card, salary pages 1–2",
      "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf",
    ),
    salesName: "Federal sales tax on goods",
    salesRates: r(18, 0),
    salesNote:
      "18% is the standard federal goods rate, not a universal tax on all Pakistan services. Provincial service taxes, further tax, retail-price schedules, special rates and exemptions need separate verification.",
    salesSource: s(
      "FBR — standard sales-tax rate notification",
      "https://download1.fbr.gov.pk/SROs/20232151124337684SRO179-2023.pdf",
    ),
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    code: "AE",
    currency: "AED",
    region: "Middle East",
    year: "Salary rules reviewed December 2026",
    profile: "Employee salary only · no personal income tax",
    basis: "Annual employment salary (not business turnover)",
    incomeNote:
      "The UAE does not levy personal income tax on employment salary. A zero salary-tax estimate does not establish that business income, corporate profits or all deductions are tax-free.",
    excluded:
      "Corporate tax on natural-person business activities, pension contributions, insurance, fees and foreign tax obligations are excluded.",
    brackets: b([[Infinity, 0]]),
    incomeSource: s(
      "UAE Government — finance and investment FAQs",
      "https://u.ae/en/Help/FAQs/finance-and-investment",
    ),
    salesName: "VAT",
    salesRates: r(5, 0),
    salesNote:
      "Standard-rated supplies use 5% VAT. Zero rating and exemption have different conditions. Free-zone incorporation alone does not make every supply zero-rated.",
    salesSource: s(
      "UAE Government — VAT",
      "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat",
    ),
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    code: "SA",
    currency: "SAR",
    region: "Middle East",
    year: "Salary rules reviewed December 2026",
    profile: "Employee salary only · not business income",
    basis: "Annual employment salary (not independent business income)",
    incomeNote:
      "Ordinary employee wages are distinguished from income from an independent activity. This calculator models salary income tax at zero, not the tax treatment of a self-employed person or a company.",
    excluded:
      "Zakat, business income tax, GOSI contributions, expat fees, insurance and tax due to another country are excluded.",
    brackets: b([[Infinity, 0]]),
    incomeSource: s(
      "ZATCA — income-tax laws and regulations",
      "https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/IncomeTax.aspx",
    ),
    salesName: "VAT",
    salesRates: r(15, 0),
    salesNote:
      "The standard VAT rate is 15%. Use zero rating only where the transaction qualifies; exempt supplies and input-tax recovery require separate analysis.",
    salesSource: s(
      "ZATCA — VAT guidance and FAQs",
      "https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQArchiveEservices.aspx?cat=10",
    ),
  },
  {
    slug: "singapore",
    name: "Singapore",
    code: "SG",
    currency: "SGD",
    region: "Asia Pacific",
    year: "YA 2026 · income earned in 2025",
    profile: "Tax resident · before personal rebates",
    basis: "Annual chargeable income after deductions and reliefs",
    incomeNote:
      "Uses resident rates effective from YA 2024 and applicable to YA 2026. Chargeable income already reflects eligible deductions and reliefs. No prior-year temporary personal rebate is carried forward.",
    excluded:
      "Non-resident rates, CPF contributions, relief calculations and personal tax rebates are excluded.",
    brackets: b([
      [20000, 0],
      [30000, 2],
      [40000, 3.5],
      [80000, 7],
      [120000, 11.5],
      [160000, 15],
      [200000, 18],
      [240000, 19],
      [280000, 19.5],
      [320000, 20],
      [500000, 22],
      [1000000, 23],
      [Infinity, 24],
    ]),
    incomeSource: s(
      "IRAS — individual income-tax rates",
      "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates",
    ),
    salesName: "GST",
    salesRates: r(9, 0),
    salesNote:
      "GST is 9% on standard-rated supplies. Only registered businesses should charge GST. Export and international-service zero rating depends on the specific transaction.",
    salesSource: s(
      "IRAS — current GST rates",
      "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates",
    ),
  },
  {
    slug: "japan",
    name: "Japan",
    code: "JP",
    currency: "JPY",
    region: "Asia Pacific",
    year: "2026",
    profile: "Resident · national income tax with reconstruction surtax",
    basis: "Annual taxable income after deductions",
    incomeNote:
      "Taxable income is rounded down to the nearest ¥1,000. The national progressive tax is increased by 2.1% reconstruction income tax. Resident tax is a separate calculation.",
    excluded:
      "Local inhabitant tax, social insurance, tax credits, separate-taxation income and the special high-income minimum-tax adjustment are excluded.",
    model: "japan",
    maxIncome: 100000000,
    brackets: b([
      [1950000, 5],
      [3300000, 10],
      [6950000, 20],
      [9000000, 23],
      [18000000, 33],
      [40000000, 40],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "National Tax Agency — income-tax calculation No. 2260",
      "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm",
    ),
    salesName: "Consumption tax",
    salesRates: r(10, 8, 0),
    salesNote:
      "Presets include national and local consumption tax together: 10% standard or 8% reduced. Reduced-rate food excludes alcohol and dining out; qualifying subscription newspapers have specific conditions.",
    salesSource: s(
      "National Tax Agency — consumption-tax rates No. 6303",
      "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm",
    ),
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    code: "NZ",
    currency: "NZD",
    region: "Asia Pacific",
    year: "2026–27 · rates from 1 April 2025",
    profile: "Individual · before tax credits and ACC",
    basis: "Annual taxable income",
    incomeNote:
      "Uses the full-year individual schedule effective from 1 April 2025. A monthly display divides the annual estimate by twelve; it is not a PAYE withholding calculation.",
    excluded:
      "ACC earners levy, KiwiSaver, student loans, independent-earner credit, Working for Families and other tax credits are excluded.",
    brackets: b([
      [15600, 10.5],
      [53500, 17.5],
      [78100, 30],
      [180000, 33],
      [Infinity, 39],
    ]),
    incomeSource: s(
      "Inland Revenue — individual tax rates",
      "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals",
    ),
    salesName: "GST",
    salesRates: r(15, 0),
    salesNote:
      "GST is normally 15%. Export, land and other zero-rating rules require transaction-specific checks. GST-exempt supplies are not automatically treated as zero-rated.",
    salesSource: s(
      "Inland Revenue — charging GST",
      "https://www.ird.govt.nz/charging-gst",
    ),
  },
  {
    slug: "ireland",
    name: "Ireland",
    code: "IE",
    currency: "EUR",
    region: "Europe",
    year: "2026",
    profile: "Single individual · income tax before credits",
    basis: "Annual taxable income",
    incomeNote:
      "Uses the single-person €44,000 standard-rate band. Personal and employee tax credits are not subtracted. Married, civil-partner and single-parent bands can differ.",
    excluded:
      "USC, PRSI, personal and PAYE credits, relief calculations and different family assessment bands are excluded.",
    brackets: b([
      [44000, 20],
      [Infinity, 40],
    ]),
    incomeSource: s(
      "Revenue — 2026 tax rates and relief charts",
      "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx?year=2026",
    ),
    salesName: "VAT",
    salesRates: r(23, 13.5, 9, 4.8, 0),
    salesNote:
      "23% is the standard rate. Reduced rates depend on the goods or service and supply date; 4.8% is a specialist livestock rate, not a general small-business rate.",
    salesSource: s(
      "Revenue — current VAT rates",
      "https://www.revenue.ie/en/vat/vat-rates/search-vat-rates/current-VAT-rates.aspx",
    ),
  },
  {
    slug: "south-africa",
    name: "South Africa",
    code: "ZA",
    currency: "ZAR",
    region: "Africa",
    year: "2027 year · 1 March 2026–28 February 2027",
    profile: "Individual under 65 · primary rebate included",
    basis: "Annual taxable income",
    incomeNote:
      "Applies the 2027 SARS brackets and the R17,820 primary rebate for a person under 65. Tax cannot fall below zero. Secondary and tertiary age rebates are not included.",
    excluded:
      "Medical tax credits, age-65 and age-75 additional rebates, UIF, retirement-deduction calculations and provisional payments are excluded.",
    model: "south-africa",
    brackets: b([
      [245100, 18],
      [383100, 26],
      [530200, 31],
      [695800, 36],
      [887000, 39],
      [1878600, 41],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "SARS — individual rates and rebates",
      "https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/",
    ),
    salesName: "VAT",
    salesRates: r(15, 0),
    salesNote:
      "The standard rate is 15%. Do not use the abandoned 2025 VAT-increase proposals. Zero-rated basic food and exported supplies have specific requirements.",
    salesSource: s(
      "SARS — value-added tax",
      "https://www.sars.gov.za/types-of-tax/value-added-tax/",
    ),
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    code: "NL",
    currency: "EUR",
    region: "Europe",
    year: "2026",
    profile: "Below AOW age all year · Box 1 before credits",
    basis: "Annual taxable Box 1 income",
    incomeNote:
      "The first bracket includes national-insurance premiums: 35.75% is not income tax alone. This estimate is for someone below AOW age throughout the year and does not subtract general or employment tax credits.",
    excluded:
      "Tax credits, AOW-age and part-year adjustments, Box 2, Box 3, health-insurance contributions and payroll deductions are excluded.",
    brackets: b([
      [38883, 35.75],
      [78426, 37.56],
      [Infinity, 49.5],
    ]),
    incomeSource: s(
      "Belastingdienst — Box 1 rates",
      "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/",
    ),
    salesName: "VAT / BTW",
    salesRates: r(21, 9, 0),
    salesNote:
      "Use 21% for standard-rated supplies or 9% only for eligible goods and services. The small-business scheme, reverse charge and international supplies need separate treatment.",
    salesSource: eu,
  },
  {
    slug: "spain",
    name: "Spain",
    code: "ES",
    currency: "EUR",
    region: "Europe",
    year: "2025 income · return filed in 2026",
    profile: "IRPF state component only · before personal minimum",
    basis: "Annual general taxable base (base liquidable general)",
    incomeNote:
      "This is only the state portion of the general IRPF scale before applying the personal and family minimum. The autonomous-community scale must be added separately. It is deliberately not presented as total Spanish income tax.",
    excluded:
      "Autonomous-community tax, personal and family minimum adjustment, credits, social security and the separate savings-income base are excluded.",
    brackets: b([
      [12450, 9.5],
      [20200, 12],
      [35200, 15],
      [60000, 18.5],
      [300000, 22.5],
      [Infinity, 24.5],
    ]),
    incomeSource: s(
      "Agencia Tributaria — 2025 state IRPF scale",
      "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2025/8-cumplimentacion-irpf/8_4-cuota-integra/8_4_3-gravamen-base-liquidable-general/8_4_3_1-cuota-integra-estatal.html",
    ),
    salesName: "VAT / IVA",
    salesRates: r(21, 10, 4, 0),
    salesNote:
      "These IVA presets cover mainland Spain and the Balearic Islands. The Canary Islands use IGIC; Ceuta and Melilla use a separate system. Product classification determines reduced-rate eligibility.",
    salesSource: eu,
  },
  {
    slug: "italy",
    name: "Italy",
    code: "IT",
    currency: "EUR",
    region: "Europe",
    year: "2026 income",
    profile: "National IRPEF · before deductions from tax",
    basis: "Annual taxable income after deductible expenses",
    incomeNote:
      "Uses the 2026 national scale with 33% in the €28,000–€50,000 band. A return labeled 730/2026 concerns 2025 income and can show the earlier 35% rate instead.",
    excluded:
      "Regional and municipal addizionali, employee and family tax credits, social contributions and substitute-tax regimes are excluded.",
    brackets: b([
      [28000, 23],
      [50000, 33],
      [Infinity, 43],
    ]),
    incomeSource: s(
      "Italian Chamber of Deputies — current personal income taxation",
      "https://temi.camera.it/leg19/temi/19_tl18_irpef",
    ),
    salesName: "VAT / IVA",
    salesRates: r(22, 10, 5, 4, 0),
    salesNote:
      "22% is the standard IVA rate. The 10%, 5% and 4% rates apply to specified supplies; a reduced rate is not chosen simply because the customer is an individual.",
    salesSource: eu,
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    code: "MY",
    currency: "MYR",
    region: "Asia Pacific",
    year: "YA 2025 · published resident schedule",
    profile: "Resident individual · before rebates",
    basis: "Annual chargeable income after reliefs",
    incomeNote:
      "The published YA 2025 schedule is used explicitly; it is not labeled as a verified YA 2026 schedule. Enter chargeable income after reliefs. Any eligible personal, spouse or zakat rebate needs separate treatment.",
    excluded:
      "Non-resident flat rates, personal rebates, zakat offsets, relief calculations, EPF and SOCSO are excluded.",
    brackets: b([
      [5000, 0],
      [20000, 1],
      [35000, 3],
      [50000, 6],
      [70000, 11],
      [100000, 19],
      [400000, 25],
      [600000, 26],
      [2000000, 28],
      [Infinity, 30],
    ]),
    incomeSource: s(
      "HASiL — resident individual tax rates",
      "https://www.hasil.gov.my/en/individu/kadar-cukai/",
    ),
    salesName: "SST — sales OR service tax",
    salesRates: [
      { label: "Sales tax — standard goods category", rate: 10 },
      { label: "Sales tax — eligible reduced category", rate: 5 },
      { label: "Service tax — general category", rate: 8 },
      { label: "Service tax — eligible 6% category", rate: 6 },
    ],
    salesNote:
      "Malaysia SST is not VAT. Choose sales tax OR service tax for the relevant supply; do not add these rates together. Specific goods, service categories, registration rules and effective dates matter. Fixed-amount credit-card service tax and exemptions are not modeled.",
    salesSource: s(
      "Royal Malaysian Customs — SST background",
      "https://mysst.customs.gov.my/background/",
    ),
  },
  {
    slug: "china",
    name: "China",
    code: "CN",
    currency: "CNY",
    region: "Asia Pacific",
    year: "2026 · annual comprehensive-income schedule",
    profile: "Resident individual · comprehensive income only",
    basis: "Annual taxable comprehensive income after deductions",
    incomeNote:
      "Enter the annual taxable amount after the RMB60,000 basic expense deduction and eligible additional deductions. Business income and separately taxed items use different rules.",
    excluded:
      "Non-resident monthly schedules, annual-bonus elections, business income, social contributions and deduction eligibility calculations are excluded.",
    brackets: b([
      [36000, 3],
      [144000, 10],
      [300000, 20],
      [420000, 25],
      [660000, 30],
      [960000, 35],
      [Infinity, 45],
    ]),
    incomeSource: s(
      "State Taxation Administration — Individual Income Tax Law",
      "https://fgk.chinatax.gov.cn/eng/c102962/c102967/c102997/c103004/c5245849/content.html",
    ),
    salesName: "VAT",
    salesRates: r(13, 9, 6, 0),
    salesNote:
      "These are general-taxpayer VAT rates, not small-scale taxpayer levy rates. The VAT Law took effect on 1 January 2026. Exports, exemptions and special collection methods require separate checks.",
    salesSource: s(
      "State Taxation Administration — tax system and VAT Law",
      "https://www.chinatax.gov.cn/eng/c101270/c101271/c5157953/content.html",
    ),
  },
];
export function countryForTool(slug: string) {
  return COUNTRIES.find(
    (c) =>
      slug === `${c.slug}-income-tax-calculator` ||
      slug === `${c.slug}-sales-tax-calculator`,
  );
}
export const incomeSlug = (c: Country) => `${c.slug}-income-tax-calculator`;
export const salesSlug = (c: Country) => `${c.slug}-sales-tax-calculator`;
export const businessPath = (c: Country) => `/start-business/${c.slug}`;
