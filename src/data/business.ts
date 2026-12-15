import { COUNTRIES, type Source } from "./countries";
export type BusinessGuide = {
  country: string;
  intro: string;
  authority: string;
  source: Source;
  structure: string;
  registration: string;
  tax: string;
  employment: string;
  foreign: string;
  laws: string[];
  watch: string;
  documents: string[];
};
/** Starter requirements; sector, municipality and immigration checks remain separate. */
export const BUSINESS: BusinessGuide[] = [
  {
    country: "united-states",
    intro:
      "Start with the state where the business will actually operate. A US LLC, a corporation and a sole proprietorship have different liability and tax consequences; an inexpensive filing in another state does not remove local obligations.",
    authority:
      "State Secretary of State, IRS, state revenue department and local licensing office",
    source: {
      title: "US Small Business Administration — launch your business",
      url: "https://www.sba.gov/counseling/launch-your-business/",
    },
    structure:
      "Compare sole proprietorship, partnership, LLC and corporation. State entity law and federal tax classification are separate decisions. Agree who owns the intellectual property before accepting investment.",
    registration:
      "Check the name, registered-agent requirement, formation filing and any foreign qualification in other states. Obtain an EIN where needed and check city or county permits.",
    tax: "Map federal business tax, state income or franchise tax and destination-based sales-tax obligations. An EIN is not a sales-tax permit. Use the relevant state revenue department for product taxability and nexus.",
    employment:
      "Before hiring, check federal and state payroll registration, worker classification, unemployment insurance and workers’ compensation. Employment contracts do not override wage and hour rules.",
    foreign:
      "Owning an entity does not grant a visa or work authorization. Foreign founders should resolve immigration, US tax residence and cross-border reporting separately.",
    laws: [
      "State LLC or corporation statute: formation and governance",
      "Internal Revenue Code: federal classification and tax",
      "Fair Labor Standards Act and applicable state employment laws",
      "State consumer privacy and industry-specific data rules",
    ],
    watch:
      "Do not assume every US entity must make the same beneficial-ownership filing. Federal reporting rules have changed; check current FinCEN guidance for your entity rather than an old checklist.",
    documents: [
      "Owner and director identification",
      "Registered-agent and operating address details",
      "Articles or formation certificate",
      "Operating agreement or bylaws",
      "EIN and state tax-registration records",
    ],
  },
  {
    country: "united-kingdom",
    intro:
      "A UK limited company is a separate legal person. Plan the director duties, share ownership and ongoing filing calendar before treating incorporation as the finish line.",
    authority: "Companies House, HMRC, ICO and the relevant local authority",
    source: {
      title: "GOV.UK — set up a limited company",
      url: "https://www.gov.uk/set-up-limited-company",
    },
    structure:
      "Decide whether a sole trader, partnership or private company fits the work and liability. For a company, choose directors, shareholders, the registered office and appropriate articles.",
    registration:
      "Check the name, identify people with significant control and complete Companies House incorporation. Confirm current identity-verification requirements for directors and PSCs before filing.",
    tax: "Set up the relevant HMRC accounts for Corporation Tax, VAT and PAYE. VAT registration and the right to charge VAT are distinct from company registration.",
    employment:
      "Check right-to-work procedures, employer payroll, workplace pensions, insurance and written employment particulars before the first employee starts.",
    foreign:
      "An overseas shareholder can own shares, but ownership does not give permission to work in the UK. Check the registered-office rules and immigration position independently.",
    laws: [
      "Companies Act 2006: company formation, duties and accounts",
      "Economic Crime and Corporate Transparency Act 2023: register reform and identity checks",
      "UK GDPR and Data Protection Act 2018: personal data",
      "Employment Rights Act and workplace pension rules",
    ],
    watch:
      "Keep annual accounts and confirmation statements on the calendar. An inactive company can still have Companies House obligations.",
    documents: [
      "Director and PSC identity details",
      "Registered office and service addresses",
      "Shareholder and share-allocation details",
      "Memorandum and articles",
      "Business activity SIC code",
    ],
  },
  {
    country: "canada",
    intro:
      "Choose between federal and provincial incorporation with your operating footprint in mind. Federal incorporation does not replace registration in the provinces where the company carries on business.",
    authority:
      "Corporations Canada or provincial registry, CRA and provincial revenue authorities",
    source: {
      title: "Canada.ca — registering a corporation",
      url: "https://www.canada.ca/en/services/business/start/register-with-gov/register-corp.html",
    },
    structure:
      "Compare sole proprietorship, partnership and corporation. Pick the incorporation jurisdiction, share structure and governance that fit the founders and expected investors.",
    registration:
      "File through the appropriate corporate registry, arrange the registered office and complete any extra-provincial registrations. Obtain a business number and the relevant CRA program accounts.",
    tax: "Check corporation income tax, GST/HST, payroll and provincial sales taxes. GST/HST place-of-supply rules and provincial taxability can lead to different invoice treatment.",
    employment:
      "Employment standards and workers’ compensation are usually jurisdiction-specific. Confirm provincial requirements unless the business is in a federally regulated industry.",
    foreign:
      "Review investment review, director-residency rules for the chosen jurisdiction and work authorization. Incorporating federally or provincially does not determine immigration status.",
    laws: [
      "Canada Business Corporations Act for federal corporations, or provincial corporate legislation",
      "Income Tax Act and Excise Tax Act: federal tax and GST/HST",
      "Applicable employment standards and workers’ compensation legislation",
      "PIPEDA or applicable provincial private-sector privacy legislation",
    ],
    watch:
      "A federal corporate name and a CRA business number do not automatically complete all provincial licensing or sales-tax registrations.",
    documents: [
      "Articles and share structure",
      "Registered office and directors’ details",
      "Name-search or numbered-company choice",
      "Business number and tax-account records",
      "Extra-provincial registrations where applicable",
    ],
  },
  {
    country: "australia",
    intro:
      "Decide the structure before registering a business name. An Australian business name identifies a trading name; it does not create a company or protect a trademark.",
    authority:
      "ASIC, Australian Business Register, ATO and state or territory licensing authorities",
    source: {
      title: "business.gov.au — register a company",
      url: "https://business.gov.au/registrations/register-a-company",
    },
    structure:
      "Compare sole trader, partnership, trust and company. A proprietary company brings director obligations and separate governance under the Corporations Act.",
    registration:
      "Use the Business Registration Service for the applicable registrations. Company registration produces an ACN; an ABN and a business name are different registrations.",
    tax: "Check ATO registrations for income tax, GST and PAYG withholding. State payroll tax can apply separately from federal PAYG obligations.",
    employment:
      "Review Fair Work obligations, superannuation, award coverage, workers’ compensation and state payroll requirements before employing staff.",
    foreign:
      "Check resident-director requirements, foreign-investment screening and visa permission. A shareholding is not permission to work in Australia.",
    laws: [
      "Corporations Act 2001: companies and directors",
      "A New Tax System (Goods and Services Tax) Act 1999: GST",
      "Fair Work Act 2009 and applicable awards",
      "Privacy Act 1988 where the business is covered",
    ],
    watch:
      "ASIC annual reviews are ongoing obligations. Confirm the annual statement and payment date rather than only saving the initial certificate.",
    documents: [
      "Director consents and identity details",
      "Registered office consent",
      "Company name and share structure",
      "Constitution or replaceable-rule decision",
      "ACN, ABN and tax registrations",
    ],
  },
  {
    country: "germany",
    intro:
      "A German setup combines legal formation, registration and tax onboarding. The commercial register and the local trade office have different jobs, so plan both rather than assuming one entry completes everything.",
    authority: "Notary, Handelsregister, local Gewerbeamt and Finanzamt",
    source: {
      title: "Germany Trade & Invest — company setup",
      url: "https://www.gtai.de/en/invest/investment-guide/company-set-up-in-germany",
    },
    structure:
      "Consider a GmbH, UG, partnership or branch. The capital and liability implications differ; clarify the operating model before committing to a legal form.",
    registration:
      "Arrange the required formation documents, notarial process and commercial-register filing. Notify the competent local trade office where the activity requires it.",
    tax: "Complete tax onboarding with the Finanzamt and establish VAT, payroll and accounting treatment. Corporate income tax, solidarity surcharge and municipal trade tax are separate from personal income tax.",
    employment:
      "Check employment contracts, payroll withholding, social-insurance registration and accident insurance. A contractor label does not settle employment status.",
    foreign:
      "Foreign ownership, management activity and permission to live or work in Germany are separate checks. Review regulated-profession and investment-screening requirements where relevant.",
    laws: [
      "GmbHG: limited-liability company formation and governance",
      "Handelsgesetzbuch: commercial and accounting obligations",
      "Einkommensteuergesetz, Körperschaftsteuergesetz and Umsatzsteuergesetz: tax",
      "GDPR and Bundesdatenschutzgesetz: data protection",
    ],
    watch:
      "A company can have obligations before its first sale. Agree the formation-cost treatment and responsibility for filings with the notary and accountant.",
    documents: [
      "Articles and shareholder list",
      "Managing-director identification",
      "Registered office and business purpose",
      "Capital-contribution evidence",
      "Register, trade-office and tax records",
    ],
  },
  {
    country: "france",
    intro:
      "France uses the online business formalities portal for creation and changes. Choose the legal form and social status carefully: a micro-entrepreneur regime is not simply a cheaper version of every company.",
    authority: "INPI formalities portal, tax office and Urssaf",
    source: {
      title: "French tax authority — registering a business",
      url: "https://www.impots.gouv.fr/professionnel/questions/comment-declarer-linstallation-de-mon-entreprise-en-france",
    },
    structure:
      "Compare entreprise individuelle, SARL/EURL and SAS/SASU with an adviser. Governance, manager status and social contributions differ.",
    registration:
      "Prepare the constitution and supporting documents for your legal form, then submit the creation formalities through the guichet unique. Check beneficial-owner information and regulated-activity evidence.",
    tax: "Set up the professional tax account and establish the income-tax or corporate-tax regime and VAT treatment. Do not assume a micro regime removes every reporting obligation.",
    employment:
      "Confirm Urssaf onboarding, payroll declarations, employment contracts and the applicable collective agreement before hiring.",
    foreign:
      "Check residence and professional eligibility separately from share ownership. Some regulated activities require qualifications or specific authorization.",
    laws: [
      "Code de commerce: companies and commercial obligations",
      "Code général des impôts: business taxation and TVA",
      "Code du travail: employment and collective agreements",
      "GDPR and French data-protection law: personal information",
    ],
    watch:
      "A submitted application is not the same as a complete registration. Keep the acknowledgment and resolve requests for missing documents through the portal.",
    documents: [
      "Founder and manager identity",
      "Registered-office evidence",
      "Signed statutes where applicable",
      "Capital and legal-notice evidence where required",
      "Beneficial-owner and activity details",
    ],
  },
  {
    country: "india",
    intro:
      "For an Indian company, incorporation is only the first part of getting ready to trade. The business model determines GST, state registrations, labour compliance and any sector approval.",
    authority:
      "Ministry of Corporate Affairs, Income Tax Department, GST authorities and state departments",
    source: {
      title: "MCA — SPICe+ incorporation and linked filings",
      url: "https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html",
    },
    structure:
      "Compare proprietorship, partnership, LLP and private limited company. Liability, investor expectations and ongoing reporting should drive the choice.",
    registration:
      "For a company, prepare the name, directors, registered office and constitutional documents for SPICe+ and linked forms. Digital signatures and director information must match the filings.",
    tax: "Confirm PAN/TAN arrangements, bank activation and GST registration where required. State shop-and-establishment or professional-tax obligations can be separate.",
    employment:
      "Review applicable labour codes or laws and their commencement, state rules, payroll withholding, EPFO and ESIC coverage. Do not copy another state’s checklist without checking applicability.",
    foreign:
      "Check the FDI policy, sector caps, approval route and FEMA reporting before receiving foreign investment. A company registration does not itself permit every foreign-funded activity.",
    laws: [
      "Companies Act 2013 or Limited Liability Partnership Act 2008: entity framework",
      "CGST Act and state GST legislation: indirect tax",
      "Foreign Exchange Management Act: foreign investment and reporting",
      "Applicable labour and personal-data legislation, including commencement rules",
    ],
    watch:
      "The income-tax and payroll transition across legislation and tax years needs explicit checking. Use the law for the relevant financial or tax year.",
    documents: [
      "Director identification and digital signatures",
      "Registered-office proof and consent",
      "Memorandum and articles",
      "Ownership and capital details",
      "PAN/TAN, bank and applicable GST records",
    ],
  },
  {
    country: "pakistan",
    intro:
      "Separate company formation from tax and operating registrations. SECP incorporates companies, FBR handles federal tax, and service businesses may also need a provincial revenue authority.",
    authority:
      "SECP, FBR, provincial revenue authority and local licensing departments",
    source: {
      title: "SECP — registration of a company",
      url: "https://www.secp.gov.pk/company-formation/registration-of-company/",
    },
    structure:
      "Compare sole proprietorship, partnership, single-member company, private company and LLP. Decide ownership, founder responsibilities and the IP assignment before filing.",
    registration:
      "Reserve the company name and submit the SECP incorporation documents for the selected form. Keep director, registered-office and beneficial-ownership information consistent.",
    tax: "Activate the relevant FBR/IRIS income-tax registration and check federal goods sales tax separately from provincial services tax. An NTN alone is not proof that every sales-tax obligation is complete.",
    employment:
      "Check the province’s employment requirements, payroll withholding, social-security and EOBI coverage, and any shop-and-establishment registration.",
    foreign:
      "Check the activity’s foreign-investment conditions, bank documentation, remittance and sector approvals. Foreign share ownership does not settle visa or employment permission.",
    laws: [
      "Companies Act 2017 and applicable incorporation regulations",
      "Income Tax Ordinance 2001 as amended by the relevant Finance Act",
      "Sales Tax Act 1990 and applicable provincial service-tax laws",
      "Applicable provincial employment, social-security and sector legislation",
    ],
    watch:
      "Do not apply the federal 18% goods rate automatically to software or other services. Identify the service location and relevant provincial authority first.",
    documents: [
      "CNIC or passport details",
      "Company name and principal activity",
      "Memorandum and articles",
      "Director consents and registered address",
      "NTN and applicable sales/service-tax records",
    ],
  },
  {
    country: "united-arab-emirates",
    intro:
      "Start by choosing the actual licensed activity and customer market. A mainland company and a free-zone company can face different operating permissions even when both allow foreign ownership.",
    authority:
      "Emirate economic department or free-zone authority, Federal Tax Authority and labour/immigration authorities",
    source: {
      title: "UAE Ministry of Economy & Tourism — establishing companies",
      url: "https://www.moet.gov.ae/en/establishing-companies",
    },
    structure:
      "Compare the legal forms and permitted activities offered by the relevant mainland or free-zone authority. Check whether the planned UAE mainland sales need an additional permission.",
    registration:
      "Confirm the trade name, initial approval, constitutional documents, premises and activity-specific approvals before collecting the licence.",
    tax: "Review FTA corporate-tax and VAT registration separately. Free-zone status does not automatically mean all income qualifies for a zero corporate-tax rate.",
    employment:
      "Check the employment authority for the jurisdiction, employee permits, payroll arrangements, insurance and pension or end-of-service obligations.",
    foreign:
      "Check ownership conditions for the exact activity and arrange founder residence or work permits separately. Bank onboarding can require evidence beyond the licence.",
    laws: [
      "Federal Commercial Companies Law for applicable mainland entities",
      "Relevant free-zone regulations for free-zone entities",
      "Federal Corporate Tax and VAT legislation",
      "Applicable labour, immigration and personal-data laws",
    ],
    watch:
      "A package price may exclude visa, office, renewal and bank-account costs. Ask the licensing authority which activities and locations the licence actually covers.",
    documents: [
      "Shareholder and manager passports",
      "Approved activity and trade name",
      "Constitutional and ownership documents",
      "Premises or lease evidence",
      "Licence and FTA registration records",
    ],
  },
  {
    country: "saudi-arabia",
    intro:
      "For a foreign investor, confirm investment registration and activity eligibility before commercial registration. Saudi setup guidance that still treats every application as the old investment-licence process can be out of date.",
    authority:
      "MISA, Saudi Business Center, Ministry of Commerce, ZATCA and labour authorities",
    source: {
      title: "MISA — updated Investment Law",
      url: "https://misa.gov.sa/activities/laws-regulations-copy/",
    },
    structure:
      "Choose an entity and activity classification that match the ownership and business model. Some activities have additional conditions or restrictions.",
    registration:
      "A foreign investor must complete the required MISA registration before investment activity. Then arrange commercial registration and the necessary operating licences.",
    tax: "Confirm ZATCA treatment for income tax, zakat, VAT and withholding based on ownership and transactions. No employee salary tax does not mean no business tax.",
    employment:
      "Check labour onboarding, GOSI, Qiwa and localization requirements for the actual business. Visa and employment permissions are distinct from the investment record.",
    foreign:
      "Review the permitted activity, investor documentation and any restricted-activity approvals. Do not assume a generic foreign-owned trading structure fits every sector.",
    laws: [
      "Updated Investment Law and its implementing regulations",
      "Companies Law and commercial-registration requirements",
      "Income Tax Law, zakat rules and VAT legislation",
      "Labour Law and applicable personal-data protection requirements",
    ],
    watch:
      "Use the current MISA activity category and registration process, not a blanket claim that every foreign business has the same capital or staffing requirement.",
    documents: [
      "Investor and beneficial-owner details",
      "Foreign-company records where applicable",
      "Business activity classification",
      "Articles and manager authorization",
      "Investment and commercial-registration records",
    ],
  },
  {
    country: "singapore",
    intro:
      "Plan the local officer and compliance arrangements before registering. A Singapore company needs a workable governance setup, not simply a reserved name and a mailing address.",
    authority:
      "ACRA/Bizfile, IRAS, Ministry of Manpower and relevant licensing agencies",
    source: {
      title: "ACRA — registering a local company",
      url: "https://www.acra.gov.sg/register/business/registering-different-business-structures/local-company/",
    },
    structure:
      "Compare sole proprietorship, LLP and private company. Review liability, shareholder plans and the cost of company-secretarial and annual reporting work.",
    registration:
      "Reserve the name, prepare the constitution, share details and registered office, and appoint eligible officers. A company needs at least one director meeting local residency requirements.",
    tax: "Arrange IRAS access, accounting records and corporate-tax filings. Register for GST where required; unregistered businesses must not simply add GST to invoices.",
    employment:
      "Check work passes, employment conditions and CPF obligations for applicable employees. Foreign founders who work locally need the appropriate permission.",
    foreign:
      "Foreign applicants should check ACRA’s Corporate Service Provider requirements and the resident-director rules before starting the filing.",
    laws: [
      "Companies Act 1967: incorporation and company governance",
      "Income Tax Act and Goods and Services Tax Act",
      "Employment Act and applicable work-pass rules",
      "Personal Data Protection Act: collection and use of personal data",
    ],
    watch:
      "A nominee or service arrangement does not remove the actual directors’ responsibilities. Agree who maintains statutory registers and files annual returns.",
    documents: [
      "Director and shareholder identity details",
      "Registered office and constitution",
      "Share capital and allocation",
      "Officer consents",
      "Bizfile registration and tax-access records",
    ],
  },
  {
    country: "japan",
    intro:
      "Choose a Japanese operating form before signing premises or hiring. A representative office, branch, kabushiki kaisha and godo kaisha have different permitted activities and registration needs.",
    authority:
      "Legal Affairs Bureau, National Tax Agency, local government and labour/social-insurance offices",
    source: {
      title: "JETRO — laws and regulations on setting up business",
      url: "https://www.jetro.go.jp/en/invest/setting_up/",
    },
    structure:
      "Compare a branch with a K.K. or G.K. subsidiary. A representative office is not a substitute for an entity that needs to carry on revenue-generating business.",
    registration:
      "Prepare the constitution, representative details and required authentication, then complete the commercial registration for the selected form.",
    tax: "Check national and local tax notifications, payroll withholding and consumption-tax status. Qualified-invoice registration affects customer input-tax treatment and needs separate consideration.",
    employment:
      "Review the Labor Standards Act, workplace rules, social-insurance coverage and the appropriate labour-office notifications.",
    foreign:
      "Check residence status, investment notifications and the precise business activity. Incorporation is not automatically a Business Manager residence approval.",
    laws: [
      "Companies Act: company formation and governance",
      "Income Tax Act, Corporation Tax Act and Consumption Tax Act",
      "Labor Standards Act and Minimum Wage Act",
      "Act on the Protection of Personal Information",
    ],
    watch:
      "Bank onboarding, premises and immigration may take different paths. Plan the order with a local professional rather than assuming a registration certificate completes all three.",
    documents: [
      "Founder and representative identification",
      "Articles and authentication evidence",
      "Capital-payment evidence",
      "Registered-office details",
      "Commercial registration and tax notifications",
    ],
  },
  {
    country: "new-zealand",
    intro:
      "A New Zealand company is straightforward to register only after the directors, addresses and ownership are ready. The resident-director requirement is a practical early check for overseas founders.",
    authority:
      "Companies Office, Inland Revenue and relevant local or sector licensing bodies",
    source: {
      title: "Business.govt.nz — registering a New Zealand company",
      url: "https://www.business.govt.nz/browse-our-resource-library/rules-and-regulations/registering-a-new-zealand-company",
    },
    structure:
      "Compare sole trader, partnership and company. Work out the share structure, director responsibilities and whether a constitution is needed.",
    registration:
      "Reserve the name and complete Companies Register incorporation with the necessary consents. Check the director residency eligibility before submitting.",
    tax: "Set up Inland Revenue access and the relevant income-tax, GST and employer registrations. GST registration is separate from a company’s legal existence.",
    employment:
      "Check employment agreements, PAYE, KiwiSaver and ACC arrangements. Contractor classification needs to reflect the relationship in practice.",
    foreign:
      "At least one director must satisfy the New Zealand or qualifying Australian residency route. Immigration permission and overseas-investment approval are separate questions.",
    laws: [
      "Companies Act 1993: companies and director eligibility",
      "Income Tax Act 2007 and Goods and Services Tax Act 1985",
      "Employment Relations Act 2000 and Holidays Act 2003",
      "Privacy Act 2020: personal information",
    ],
    watch:
      "The Australian director route has additional conditions, including directorship of an Australian company. Living in Australia alone is not the complete test.",
    documents: [
      "Director and shareholder consents",
      "Name reservation",
      "Registered office and service address",
      "Share allocations and constitution if used",
      "IRD and applicable GST/employer records",
    ],
  },
  {
    country: "ireland",
    intro:
      "Keep the CRO registration process and Revenue tax registration distinct. An Irish company number starts the legal entity; tax access, beneficial-owner reporting and employer setup still need planning.",
    authority:
      "Companies Registration Office, Revenue, RBO and relevant sector regulators",
    source: {
      title: "CRO — business registration",
      url: "https://cro.ie/registration/",
    },
    structure:
      "Compare sole trader, partnership and the appropriate company type. Decide the constitution, directors, secretary and ownership before incorporation.",
    registration:
      "Use CRO/CORE for the chosen entity filing. Confirm registered-office and director-residency or permitted alternative requirements, and check beneficial-ownership registration.",
    tax: "After receiving the CRO number, arrange Revenue registration and ROS access for the applicable Corporation Tax, VAT and employer obligations.",
    employment:
      "Check PAYE operation, written employment terms, working-time rules and required social-insurance treatment before hiring.",
    foreign:
      "Check EEA-resident director requirements and any permitted bond or other alternative. Company ownership does not establish residence or an employment permission.",
    laws: [
      "Companies Act 2014: formation, officers and reporting",
      "Taxes Consolidation Act 1997 and VAT Consolidation Act 2010",
      "Applicable employment and working-time legislation",
      "GDPR and Data Protection Act 2018",
    ],
    watch:
      "The annual return date and financial statements matter after incorporation, including periods when trading is limited.",
    documents: [
      "Constitution and incorporation application",
      "Director and secretary details",
      "Registered office",
      "Shareholder and beneficial-owner information",
      "CRO certificate and Revenue registration",
    ],
  },
  {
    country: "south-africa",
    intro:
      "CIPC registration creates the company framework, but trading may also involve SARS, employment and municipal requirements. Decide the business form and beneficial ownership before filing.",
    authority:
      "CIPC, SARS, Department of Employment and Labour and local municipality",
    source: {
      title: "CIPC — registering a business",
      url: "https://www.cipc.co.za/?page_id=10462",
    },
    structure:
      "Compare sole proprietorship, partnership and private company. A standard Memorandum of Incorporation may not cover every founder arrangement.",
    registration:
      "Complete CIPC incorporation and keep director and beneficial-ownership information current. Confirm any municipal or activity-specific trading permissions.",
    tax: "Confirm the SARS tax record and eFiling access, and check VAT, PAYE and provisional-tax obligations as applicable. Company registration does not itself authorize charging VAT.",
    employment:
      "Review employment conditions, UIF, compensation coverage and payroll registrations. Check whether sector-specific bargaining council obligations apply.",
    foreign:
      "Foreign ownership, director identification and permission to work are separate issues. Check regulated activities and bank documentation before committing funds.",
    laws: [
      "Companies Act 71 of 2008: companies and governance",
      "Income Tax Act and Value-Added Tax Act",
      "Basic Conditions of Employment Act and Labour Relations Act",
      "Protection of Personal Information Act: personal data",
    ],
    watch:
      "CIPC annual returns, beneficial-ownership information and tax returns are different filings; keep a calendar for each.",
    documents: [
      "Director identification",
      "Memorandum of Incorporation",
      "Registered-office details",
      "Ownership and beneficial-owner records",
      "CIPC and SARS registration details",
    ],
  },
  {
    country: "netherlands",
    intro:
      "Choose the legal form before the KVK appointment. A Dutch sole proprietorship and a BV have different liability, notarial and tax implications even when they serve the same customers.",
    authority:
      "KVK, Belastingdienst, municipality and relevant licensing authority",
    source: {
      title: "Business.gov.nl — register with KVK",
      url: "https://business.gov.nl/starting-your-business/registering-your-business/registration-at-the-netherlands-chamber-of-commerce-kvk/",
    },
    structure:
      "Compare eenmanszaak, partnership and BV. For a BV, plan the civil-law notary process and shareholder arrangements.",
    registration:
      "Register with KVK and provide the business activity and address. For structures requiring a notary, coordinate the register submission with the deed.",
    tax: "Check the Belastingdienst registration and VAT identifiers, income or corporation tax and wage-tax obligations. KVK registration and VAT treatment are connected but not identical.",
    employment:
      "Review employment contracts, applicable collective agreements, payroll, social insurance and workplace obligations.",
    foreign:
      "Check residence and work permissions, any business-address constraints and the requirements for a foreign-company branch.",
    laws: [
      "Dutch Civil Code: company and contract framework",
      "Commercial Register legislation: KVK registration",
      "Income, corporate, wage and turnover-tax legislation",
      "GDPR/AVG and applicable employment legislation",
    ],
    watch:
      "A VAT number is not evidence that every invoice should include Dutch VAT. Reverse-charge, cross-border and small-business rules require separate checks.",
    documents: [
      "Identity and contact details",
      "Business address evidence",
      "Activities and ownership details",
      "Notarial deed where required",
      "KVK extract and tax identifiers",
    ],
  },
  {
    country: "spain",
    intro:
      "Spanish setup can involve a notary, the commercial register, AEAT and social security. Start by choosing whether you will trade as an autónomo, a company or a branch.",
    authority:
      "Mercantile Registry, AEAT, Social Security Treasury and regional/local authorities",
    source: {
      title: "ICEX Invest in Spain — setting up a business",
      url: "https://www.investinspain.org/en/doing-business/setting-up-a-business",
    },
    structure:
      "Compare individual self-employment, an SL and a branch. Liability, owner remuneration and social-security treatment differ.",
    registration:
      "For a company, arrange the name, identity/tax numbers, formation deed and registry entry. Check whether CIRCE and a PAE can coordinate the applicable formalities.",
    tax: "Complete the AEAT census registration before operations and determine corporate or personal tax and IVA obligations. Regional tax systems can change the practical requirements.",
    employment:
      "Check employer social-security registration, the relevant collective agreement and workplace notifications before hiring.",
    foreign:
      "Non-resident founders need the appropriate identification and may have foreign-investment reporting obligations. Owning shares does not settle a residence or work permit.",
    laws: [
      "Capital Companies Act: company formation and governance",
      "Corporate Income Tax and VAT legislation",
      "Workers’ Statute and social-security legislation",
      "GDPR and Organic Law 3/2018: data protection",
    ],
    watch:
      "A mainland IVA calculator does not cover Canary Islands IGIC or the distinct indirect-tax rules of Ceuta and Melilla.",
    documents: [
      "Founder identity and NIE/NIF where required",
      "Company name certificate",
      "Public deed and articles",
      "Capital evidence and registered address",
      "AEAT and Social Security registrations",
    ],
  },
  {
    country: "italy",
    intro:
      "Italy’s company setup links the business register with tax and social-security procedures. The municipal SUAP can still have operating-permit requirements beyond the registry filing.",
    authority:
      "Chamber of Commerce/Registro Imprese, Agenzia delle Entrate, INPS, INAIL and municipal SUAP",
    source: {
      title: "INPS — employer registration and ComUnica",
      url: "https://www.inps.it/it/en/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/registrarsi-come-datore-di-lavoro.html",
    },
    structure:
      "Compare individual business, partnership and an SRL or other company. Check when a notarial deed and specific capital arrangements are required.",
    registration:
      "Arrange the applicable Business Register filing through ComUnica and check the SUAP process for premises, regulated activities or required SCIA submissions.",
    tax: "Confirm codice fiscale, partita IVA, tax regime and electronic-invoicing requirements with Agenzia delle Entrate. The right regime depends on the entity and activity.",
    employment:
      "Complete applicable INPS and INAIL registrations and check collective bargaining, payroll and employment notifications.",
    foreign:
      "Check immigration and permission for the intended self-employed or management activity separately from the ability to hold company shares.",
    laws: [
      "Italian Civil Code: companies and commercial obligations",
      "TUIR and VAT legislation: direct and indirect taxation",
      "Applicable employment and workplace-safety legislation",
      "GDPR and Italian personal-data protection legislation",
    ],
    watch:
      "ComUnica coordinates multiple registrations, but it does not make every local licence or professional qualification unnecessary.",
    documents: [
      "Founder identification and tax codes",
      "Deed and articles where required",
      "Business address and activity codes",
      "Digital filing and certified-contact details",
      "Business Register, VAT and social-insurance records",
    ],
  },
  {
    country: "malaysia",
    intro:
      "A Malaysian company needs suitable local officer arrangements and activity approvals. SSM incorporation, a local council licence and SST registration answer different questions.",
    authority:
      "SSM, HASiL, Royal Malaysian Customs and local licensing authorities",
    source: {
      title: "SSM — starting a company under the Companies Act 2016",
      url: "https://www.ssm.com.my/Pages/Register_Business_Company_LLP/Company/Starting_Company.aspx",
    },
    structure:
      "Compare the available sole-proprietor, partnership, LLP and company routes with attention to founder eligibility. A private company is not the same registration as a business name.",
    registration:
      "For a private company, confirm name approval, promoter details and at least one director ordinarily resident in Malaysia. Arrange the required secretary and statutory records.",
    tax: "Set up HASiL access and confirm income-tax and employer obligations. Check sales tax and service tax separately with Customs; Malaysia SST is not a single VAT.",
    employment:
      "Review employment terms, payroll withholding, EPF, SOCSO and applicable foreign-worker requirements before hiring.",
    foreign:
      "Check sector equity conditions and immigration eligibility before relying on a foreign-owned company structure. A resident director does not by itself grant a work pass.",
    laws: [
      "Companies Act 2016: incorporation and corporate governance",
      "Income Tax Act 1967: income and employer tax",
      "Sales Tax Act 2018 and Service Tax Act 2018: SST",
      "Applicable employment and personal-data protection legislation",
    ],
    watch:
      "Never add 10% sales tax and 8% service tax as a default combined Malaysian invoice rate. Establish the taxable supply and applicable regime first.",
    documents: [
      "Promoter and director identity",
      "Resident-director details",
      "Approved company name",
      "Registered office and share information",
      "SSM, tax and applicable SST records",
    ],
  },
  {
    country: "china",
    intro:
      "For mainland China, confirm foreign-investment access and the business scope before incorporation. Mainland registration is separate from Hong Kong and Macao company systems.",
    authority:
      "Local market-regulation authority, State Taxation Administration, MOFCOM and relevant sector authorities",
    source: {
      title: "Beijing Government — foreign-investment negative list",
      url: "https://english.beijing.gov.cn/government/policytoolkittwo/INV_Policy_Text/202410/t20241009_3912963.html",
    },
    structure:
      "Compare the permitted foreign-invested company or branch route and define the business scope. Restricted or prohibited sectors need an early decision, not a post-registration fix.",
    registration:
      "Check the current negative list, then arrange the local market-regulation registration, constitutional documents, legal representative and registered premises.",
    tax: "Complete tax onboarding, VAT taxpayer treatment, invoicing/fapiao arrangements and required accounting. Foreign-exchange and bank procedures can be separate.",
    employment:
      "Review employment contracts, payroll withholding, social-insurance and housing-fund requirements for the city where staff work.",
    foreign:
      "Foreign-investment information reporting, sector restrictions and work permits must be assessed separately. A negative-list check does not remove other sector approvals.",
    laws: [
      "Company Law: corporate governance and formation",
      "Foreign Investment Law and the current negative list",
      "VAT Law effective 1 January 2026 and relevant income-tax laws",
      "Labour Contract Law and applicable data, cybersecurity and cross-border transfer rules",
    ],
    watch:
      "Registered business scope, local implementation and data-transfer obligations can materially affect operations. Obtain city- and sector-specific advice before launching.",
    documents: [
      "Investor and beneficial-owner identification",
      "Authenticated foreign-investor records where required",
      "Articles and legal-representative details",
      "Business scope and premises evidence",
      "Business licence, tax and bank records",
    ],
  },
];
export function getBusiness(slug: string) {
  return BUSINESS.find((b) => b.country === slug);
}
export function businessSections(g: BusinessGuide) {
  return [
    { heading: "Choose the right business structure", text: g.structure },
    {
      heading: "Register the business and obtain permissions",
      text: g.registration,
    },
    { heading: "Set up tax, invoicing and accounting", text: g.tax },
    { heading: "Prepare for employees and contractors", text: g.employment },
    { heading: "Check foreign ownership and work permission", text: g.foreign },
  ];
}
export const BUSINESS_PAGES = COUNTRIES.map((c) => ({
  path: `/start-business/${c.slug}`,
  title: `Starting a Business in ${c.name}: Registration & Legal Checklist | Ibrahim Tools`,
  description: `Start a business in ${c.name}: company registration, government departments, key legal frameworks, tax setup and founder checklist, with official resources.`,
}));
