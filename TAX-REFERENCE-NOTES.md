# Tax and business reference notes

Reference review: 2026-12-15. The 20 jurisdictions are a practical selection, not a published ranking. This release adds 40 calculators, 40 companion articles, 20 business guides and one hub to the existing site.

## Modeling decisions

Income inputs use annual taxable or chargeable income after eligible deductions, except the explicitly labeled UAE and Saudi employment-salary models. No automatic gross-to-net calculation is implied. Every calculator presents the tax period, supported profile, calculation and exclusions in HTML. Historic schedules remain labeled with their period.

The US and Canada models are federal-only and before credits. Spain models only the state general-income component before the personal/family minimum. France models one share and gross tax before the décote. Dutch Box 1 includes national insurance in its first bracket but excludes tax credits. These estimates cannot be compared as complete country tax burdens.

Germany uses the section 32a polynomial formulas with whole-euro rounding. India includes the AY 2026–27 resident new-regime rebate, marginal relief and 4% cess, with a ₹5 million input ceiling to exclude surcharge. Pakistan uses the enacted FBR tax-year-2027 salary card rather than proposed Budget Bill figures, with a Rs 10 million ceiling. Japan includes 2.1% reconstruction income tax and floors taxable income to ¥1,000; exceptional high-income adjustments are outside scope. South Africa includes the under-65 primary rebate. Italy uses the 2026 33% middle rate, not the 2025 rate in return forms labeled 2026.

Sales calculators handle one price and one selected combined rate. US defaults to the explicitly labeled California statewide base, excluding district taxes, and offers a custom combined rate. Canada offers all 13 province/territory presets and retains Quebec rate precision. Malaysia sales tax and service tax are separate choices, never automatically added together. Exempt, zero-rated, reverse-charge and out-of-scope supplies are not interchangeable. Calculation uses unrounded values, followed by currency display rounding; it is not a jurisdiction-specific invoice or return engine.

Business guides map the main registration route, tax onboarding, employment, foreign-founder checks, key legal frameworks and documents. They deliberately do not claim to list every law, sector permission or municipality requirement. They link directly to official authorities and legal portals without affiliate redirects.

## Country income references

| Country              | Published modeled period                    | Profile                                                   | Official source                                                                                                                                                                                                                                                                  |
| -------------------- | ------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| United States        | 2026                                        | Single filer · federal ordinary income                    | [IRS — 2026 Form 1040-ES, page 10](https://www.irs.gov/pub/irs-pdf/f1040es.pdf)                                                                                                                                                                                                  |
| United Kingdom       | 2026–27                                     | England, Wales and Northern Ireland · non-savings income  | [HMRC — income-tax rates and allowances](https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past)                                                                                                            |
| Canada               | 2026                                        | Federal income tax · before credits                       | [CRA — current federal income-tax brackets](https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html)                                                                                                                               |
| Australia            | 2026–27 (1 July 2026–30 June 2027)          | Full-year Australian resident · before offsets            | [ATO — resident tax rates](https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents)                                                                                                                                                                            |
| Germany              | 2026                                        | Single assessment · Einkommensteuer                       | [Federal Ministry of Finance — §32a EStG 2026](https://ao.bundesfinanzministerium.de/lsth/2026/A-Einkommensteuergesetz/IV-Tarif-31-34b/Paragraf-32a/inhalt.html)                                                                                                                 |
| France               | 2025 income · assessed in 2026              | One tax share · gross progressive scale                   | [Service Public — income-tax calculation](https://www.service-public.gouv.fr/particuliers/vosdroits/F1419)                                                                                                                                                                       |
| India                | FY 2025–26 · AY 2026–27                     | Resident individual · new regime · ordinary slab income   | [Income Tax Department — individual tax computation](https://wm.incometaxindia.gov.in/w/computation-of-tax-for-individual-1)                                                                                                                                                     |
| Pakistan             | Tax year 2027 · 1 July 2026–30 June 2027    | Salaried individual · ordinary salary slabs               | [FBR — enacted Finance Act 2026 withholding card, salary pages 1–2](https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf)                                                                                                                            |
| United Arab Emirates | Salary rules reviewed December 2026         | Employee salary only · no personal income tax             | [UAE Government — finance and investment FAQs](https://u.ae/en/Help/FAQs/finance-and-investment)                                                                                                                                                                                 |
| Saudi Arabia         | Salary rules reviewed December 2026         | Employee salary only · not business income                | [ZATCA — income-tax laws and regulations](https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/IncomeTax.aspx)                                                                                                                                                                   |
| Singapore            | YA 2026 · income earned in 2025             | Tax resident · before personal rebates                    | [IRAS — individual income-tax rates](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates)                                                                                                |
| Japan                | 2026                                        | Resident · national income tax with reconstruction surtax | [National Tax Agency — income-tax calculation No. 2260](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm)                                                                                                                                                        |
| New Zealand          | 2026–27 · rates from 1 April 2025           | Individual · before tax credits and ACC                   | [Inland Revenue — individual tax rates](https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals)                                                                                                         |
| Ireland              | 2026                                        | Single individual · income tax before credits             | [Revenue — 2026 tax rates and relief charts](https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx?year=2026)                                                                                                                       |
| South Africa         | 2027 year · 1 March 2026–28 February 2027   | Individual under 65 · primary rebate included             | [SARS — individual rates and rebates](https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/)                                                                                                                                                                |
| Netherlands          | 2026                                        | Below AOW age all year · Box 1 before credits             | [Belastingdienst — Box 1 rates](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/)                                                                                  |
| Spain                | 2025 income · return filed in 2026          | IRPF state component only · before personal minimum       | [Agencia Tributaria — 2025 state IRPF scale](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2025/8-cumplimentacion-irpf/8_4-cuota-integra/8_4_3-gravamen-base-liquidable-general/8_4_3_1-cuota-integra-estatal.html) |
| Italy                | 2026 income                                 | National IRPEF · before deductions from tax               | [Italian Chamber of Deputies — current personal income taxation](https://temi.camera.it/leg19/temi/19_tl18_irpef)                                                                                                                                                                |
| Malaysia             | YA 2025 · published resident schedule       | Resident individual · before rebates                      | [HASiL — resident individual tax rates](https://www.hasil.gov.my/en/individu/kadar-cukai/)                                                                                                                                                                                       |
| China                | 2026 · annual comprehensive-income schedule | Resident individual · comprehensive income only           | [State Taxation Administration — Individual Income Tax Law](https://fgk.chinatax.gov.cn/eng/c102962/c102967/c102997/c103004/c5245849/content.html)                                                                                                                               |

## Transaction-tax references

- **United States:** [CDTFA — find the applicable sales-tax rate](https://cdtfa.ca.gov/taxes-and-fees/know-your-rate.htm). There is no single US sales-tax rate. California’s 7.25% is a statewide base, not a nationwide rate or a complete local rate. Enter the destination’s combined state, county and city rate using the custom option. Product taxability, nexus and exemptions require separate checks.

- **United Kingdom:** [HMRC — VAT rates](https://www.gov.uk/vat-rates). The 20% standard rate does not apply to every sale. Reduced and zero-rated supplies have specific conditions; exemption is different from zero rating. Check place-of-supply rules for international services.

- **Canada:** [CRA — GST/HST and provincial rates](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html). Choose the province or territory determined by the place-of-supply rules, not just your business address. Combined GST/PST or GST/QST presets assume the same price is taxable under both systems. Provincial exemptions can differ.

- **Australia:** [ATO — how GST works](https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/how-gst-works). The standard GST rate is 10%. GST-free supplies and input-taxed supplies are not interchangeable. This price calculator does not determine eligibility for input tax credits.

- **Germany:** [European Union — national VAT rates](https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/). Use 19% for standard-rated supplies or 7% only where the reduced-rate rules apply. A zero-rate input is for eligible transactions, not a general exemption or small-business determination.

- **France:** [European Union — national VAT rates](https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/). These are mainland France presets. Corsica and overseas territories can follow different rules. The 2.1% super-reduced rate applies only to specified supplies.

- **India:** [GST Council — September 2025 rate-reform FAQs](https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf). Common post-September-2025 GST presets are shown. Classification by HSN/SAC and notification date matters. For an intra-state transaction, the selected combined rate is split between CGST and SGST; it must not be charged twice. Compensation cess and special commodity rules are excluded.

- **Pakistan:** [FBR — standard sales-tax rate notification](https://download1.fbr.gov.pk/SROs/20232151124337684SRO179-2023.pdf). 18% is the standard federal goods rate, not a universal tax on all Pakistan services. Provincial service taxes, further tax, retail-price schedules, special rates and exemptions need separate verification.

- **United Arab Emirates:** [UAE Government — VAT](https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat). Standard-rated supplies use 5% VAT. Zero rating and exemption have different conditions. Free-zone incorporation alone does not make every supply zero-rated.

- **Saudi Arabia:** [ZATCA — VAT guidance and FAQs](https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQArchiveEservices.aspx?cat=10). The standard VAT rate is 15%. Use zero rating only where the transaction qualifies; exempt supplies and input-tax recovery require separate analysis.

- **Singapore:** [IRAS — current GST rates](<https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates>). GST is 9% on standard-rated supplies. Only registered businesses should charge GST. Export and international-service zero rating depends on the specific transaction.

- **Japan:** [National Tax Agency — consumption-tax rates No. 6303](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm). Presets include national and local consumption tax together: 10% standard or 8% reduced. Reduced-rate food excludes alcohol and dining out; qualifying subscription newspapers have specific conditions.

- **New Zealand:** [Inland Revenue — charging GST](https://www.ird.govt.nz/charging-gst). GST is normally 15%. Export, land and other zero-rating rules require transaction-specific checks. GST-exempt supplies are not automatically treated as zero-rated.

- **Ireland:** [Revenue — current VAT rates](https://www.revenue.ie/en/vat/vat-rates/search-vat-rates/current-VAT-rates.aspx). 23% is the standard rate. Reduced rates depend on the goods or service and supply date; 4.8% is a specialist livestock rate, not a general small-business rate.

- **South Africa:** [SARS — value-added tax](https://www.sars.gov.za/types-of-tax/value-added-tax/). The standard rate is 15%. Do not use the abandoned 2025 VAT-increase proposals. Zero-rated basic food and exported supplies have specific requirements.

- **Netherlands:** [European Union — national VAT rates](https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/). Use 21% for standard-rated supplies or 9% only for eligible goods and services. The small-business scheme, reverse charge and international supplies need separate treatment.

- **Spain:** [European Union — national VAT rates](https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/). These IVA presets cover mainland Spain and the Balearic Islands. The Canary Islands use IGIC; Ceuta and Melilla use a separate system. Product classification determines reduced-rate eligibility.

- **Italy:** [European Union — national VAT rates](https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/). 22% is the standard IVA rate. The 10%, 5% and 4% rates apply to specified supplies; a reduced rate is not chosen simply because the customer is an individual.

- **Malaysia:** [Royal Malaysian Customs — SST background](https://mysst.customs.gov.my/background/). Malaysia SST is not VAT. Choose sales tax OR service tax for the relevant supply; do not add these rates together. Specific goods, service categories, registration rules and effective dates matter. Fixed-amount credit-card service tax and exemptions are not modeled.

- **China:** [State Taxation Administration — tax system and VAT Law](https://www.chinatax.gov.cn/eng/c101270/c101271/c5157953/content.html). These are general-taxpayer VAT rates, not small-scale taxpayer levy rates. The VAT Law took effect on 1 January 2026. Exports, exemptions and special collection methods require separate checks.

## Business registration references

- **United States:** [US Small Business Administration — launch your business](https://www.sba.gov/counseling/launch-your-business/).
- **United Kingdom:** [GOV.UK — set up a limited company](https://www.gov.uk/set-up-limited-company).
- **Canada:** [Canada.ca — registering a corporation](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp.html).
- **Australia:** [business.gov.au — register a company](https://business.gov.au/registrations/register-a-company).
- **Germany:** [Germany Trade & Invest — company setup](https://www.gtai.de/en/invest/investment-guide/company-set-up-in-germany).
- **France:** [French tax authority — registering a business](https://www.impots.gouv.fr/professionnel/questions/comment-declarer-linstallation-de-mon-entreprise-en-france).
- **India:** [MCA — SPICe+ incorporation and linked filings](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html).
- **Pakistan:** [SECP — registration of a company](https://www.secp.gov.pk/company-formation/registration-of-company/).
- **United Arab Emirates:** [UAE Ministry of Economy & Tourism — establishing companies](https://www.moet.gov.ae/en/establishing-companies).
- **Saudi Arabia:** [MISA — updated Investment Law](https://misa.gov.sa/activities/laws-regulations-copy/).
- **Singapore:** [ACRA — registering a local company](https://www.acra.gov.sg/register/business/registering-different-business-structures/local-company/).
- **Japan:** [JETRO — laws and regulations on setting up business](https://www.jetro.go.jp/en/invest/setting_up/).
- **New Zealand:** [Business.govt.nz — registering a New Zealand company](https://www.business.govt.nz/browse-our-resource-library/rules-and-regulations/registering-a-new-zealand-company).
- **Ireland:** [CRO — business registration](https://cro.ie/registration/).
- **South Africa:** [CIPC — registering a business](https://www.cipc.co.za/?page_id=10462).
- **Netherlands:** [Business.gov.nl — register with KVK](https://business.gov.nl/starting-your-business/registering-your-business/registration-at-the-netherlands-chamber-of-commerce-kvk/).
- **Spain:** [ICEX Invest in Spain — setting up a business](https://www.investinspain.org/en/doing-business/setting-up-a-business).
- **Italy:** [INPS — employer registration and ComUnica](https://www.inps.it/it/en/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/registrarsi-come-datore-di-lavoro.html).
- **Malaysia:** [SSM — starting a company under the Companies Act 2016](https://www.ssm.com.my/Pages/Register_Business_Company_LLP/Company/Starting_Company.aspx).
- **China:** [Beijing Government — foreign-investment negative list](https://english.beijing.gov.cn/government/policytoolkittwo/INV_Policy_Text/202410/t20241009_3912963.html).

Additional legal portals are centralized in src/data/legal-resources.ts and linked on every business page and its Markdown companion.

## Verification and maintenance

- Numerical regression fixtures cover all 20 countries, official French/Japanese examples, progressive boundaries, German formula rounding, Indian marginal relief, South African rebate and sales-tax round trips.
- Browser checks cover every country set, six widths (375, 390, 430, 768, 1024 and 1440), inputs, monthly views, custom rates, checklists, source content without JavaScript and workspace privacy masks.
- Build checks validate all 371 rendered routes, canonical tags, headings, structured-data parsing and internal references. There are 170 tools in the complete site catalog.
- npm run check:tax:sources is a manual network health check, not part of the offline build. It writes .qa/tax-source-health.json. Some government hosts restrict automated requests, require browser access or time out; do not replace an authoritative link merely because a bot request is blocked. A successful HTTP response also does not establish that a rule is current.
- Re-check the official schedule, legal effect and period before modifying a year. Update source titles/URLs, assumptions, supported adjustments, fixtures and review date together. Never infer enacted rates from a budget proposal or carry a temporary rebate into another year.
- Sitemap, structured-data dates, RSS, Markdown companions and llms files are generated. Do not hand-edit dist. AI discovery files do not guarantee citation or indexing.

## Scope of QA

Local automated browser verification uses installed Chrome. Safari, Firefox, real-device hardware and government-account workflows have not been manually tested in this task. Source links are public references, not connected government filing services.
