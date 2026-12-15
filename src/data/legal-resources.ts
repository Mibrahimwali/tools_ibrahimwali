import type { Source } from "./countries";
/** Official consolidated-law or regulator portals; local and sector rules remain additional. */
export const LEGAL_RESOURCES: Record<string, Source[]> = {
  "united-states": [
    {
      title: "IRS — Internal Revenue Code and official tax guidance",
      url: "https://www.irs.gov/privacy-disclosure/tax-code-regulations-and-official-guidance",
    },
    {
      title: "US Department of Labor — Fair Labor Standards Act",
      url: "https://www.dol.gov/agencies/whd/flsa",
    },
    {
      title: "FinCEN — current beneficial-ownership information rules",
      url: "https://www.fincen.gov/boi",
    },
  ],
  "united-kingdom": [
    {
      title: "Companies Act 2006 — legislation.gov.uk",
      url: "https://www.legislation.gov.uk/ukpga/2006/46/contents",
    },
    {
      title: "Companies House — identity verification guidance",
      url: "https://www.gov.uk/government/publications/economic-crime-and-corporate-transparency-act-2023-factsheets/economic-crime-and-corporate-transparency-act-identity-verification-and-authorised-corporate-service-providers",
    },
    {
      title: "ICO — business data-protection guidance",
      url: "https://ico.org.uk/for-organisations/",
    },
  ],
  canada: [
    {
      title: "Canada Business Corporations Act",
      url: "https://laws-lois.justice.gc.ca/eng/acts/c-44/index.html",
    },
    {
      title: "CRA — business tax services",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses.html",
    },
  ],
  australia: [
    {
      title: "Corporations Act 2001 — Federal Register of Legislation",
      url: "https://www.legislation.gov.au/C2004A00818/latest/text",
    },
    {
      title: "Fair Work Ombudsman — employer obligations",
      url: "https://www.fairwork.gov.au/",
    },
  ],
  germany: [
    {
      title: "GmbHG — official English translation",
      url: "https://www.gesetze-im-internet.de/englisch_gmbhg/englisch_gmbhg.html",
    },
    {
      title: "German federal laws — consolidated legislation",
      url: "https://www.gesetze-im-internet.de/",
    },
    {
      title: "GDPR — official EU regulation",
      url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    },
  ],
  france: [
    {
      title: "Légifrance — French codes and legislation",
      url: "https://www.legifrance.gouv.fr/",
    },
    {
      title: "Guichet unique — legal framework and business formalities",
      url: "https://formalites.entreprises.gouv.fr/cadre-juridique.php",
    },
    {
      title: "Urssaf — business creation and employment declarations",
      url: "https://www.urssaf.fr/accueil/creation-entreprise-formalites.html",
    },
  ],
  india: [
    {
      title: "India Code — consolidated central legislation",
      url: "https://www.indiacode.nic.in/",
    },
    {
      title: "GST portal — registration and compliance",
      url: "https://www.gst.gov.in/",
    },
    {
      title: "Reserve Bank of India — foreign-exchange regulation",
      url: "https://www.rbi.org.in/",
    },
  ],
  pakistan: [
    {
      title: "SECP — legal framework and corporate legislation",
      url: "https://www.secp.gov.pk/laws/",
    },
    {
      title: "FBR — Finance Act 2026",
      url: "https://fbr.gov.pk/Budget2026-27/FinanceAct.html",
    },
    {
      title: "Punjab Revenue Authority — service-tax registration",
      url: "https://pra.punjab.gov.pk/",
    },
    {
      title: "Sindh Revenue Board — service-tax guidance",
      url: "https://www.srb.gos.pk/",
    },
  ],
  "united-arab-emirates": [
    {
      title: "UAE Legislation — federal laws and regulations",
      url: "https://uaelegislation.gov.ae/en",
    },
    {
      title: "Federal Tax Authority — business tax guidance",
      url: "https://tax.gov.ae/en/",
    },
    {
      title: "MOHRE — employment services and requirements",
      url: "https://www.mohre.gov.ae/",
    },
  ],
  "saudi-arabia": [
    {
      title: "MISA — Investment Law",
      url: "https://misa.gov.sa/app/uploads/2024/08/Investment-Law.pdf",
    },
    {
      title: "MISA — Investment Law implementing regulations",
      url: "https://misa.gov.sa/app/uploads/2025/06/THE-INVESTMENT-LAW-IMPLEMENTING-REGULATIONS.pdf",
    },
    {
      title: "Saudi Business Center — commercial registration and services",
      url: "https://business.sa/",
    },
  ],
  singapore: [
    {
      title: "Singapore Statutes Online — Companies Act 1967",
      url: "https://sso.agc.gov.sg/Act/CoA1967",
    },
    {
      title: "Ministry of Manpower — employment practices",
      url: "https://www.mom.gov.sg/employment-practices",
    },
    {
      title: "PDPC — business data-protection responsibilities",
      url: "https://www.pdpc.gov.sg/",
    },
  ],
  japan: [
    {
      title: "JETRO — employment laws and their application",
      url: "https://www.jetro.go.jp/en/invest/setting_up/section4/page1.html",
    },
    {
      title: "Japanese Law Translation — official law translation database",
      url: "https://www.japaneselawtranslation.go.jp/en/",
    },
  ],
  "new-zealand": [
    {
      title: "Companies Office — who can be a director",
      url: "https://companies-register.companiesoffice.govt.nz/help-centre/company-directors/who-can-be-a-director/",
    },
    {
      title: "New Zealand Legislation — current consolidated Acts",
      url: "https://www.legislation.govt.nz/",
    },
    {
      title: "Employment New Zealand — workplace obligations",
      url: "https://www.employment.govt.nz/",
    },
  ],
  ireland: [
    {
      title: "Irish Statute Book — Companies Act 2014",
      url: "https://www.irishstatutebook.ie/eli/2014/act/38/enacted/en/html",
    },
    {
      title: "Revenue — registering a new company for tax",
      url: "https://www.revenue.ie/en/starting-a-business/registering-for-tax/how-to-register-for-tax-as-a-new-company.aspx",
    },
    {
      title: "Data Protection Commission — business guidance",
      url: "https://www.dataprotection.ie/",
    },
  ],
  "south-africa": [
    {
      title: "South African Government — Companies Act 71 of 2008",
      url: "https://www.gov.za/documents/companies-act",
    },
    {
      title: "SARS — starting a business and tax services",
      url: "https://www.sars.gov.za/businesses-and-employers/",
    },
    {
      title: "Information Regulator — POPIA guidance",
      url: "https://inforegulator.org.za/",
    },
  ],
  netherlands: [
    {
      title: "Business.gov.nl — business-register requirements",
      url: "https://business.gov.nl/regulations/register-your-business-in-the-business-register/",
    },
    {
      title: "Dutch Government — laws and regulations",
      url: "https://wetten.overheid.nl/",
    },
    {
      title: "Business.gov.nl — GDPR obligations",
      url: "https://business.gov.nl/regulations/protection-personal-data/",
    },
  ],
  spain: [
    { title: "BOE — official Spanish legislation", url: "https://www.boe.es/" },
    {
      title: "ICEX — company and commercial legal framework",
      url: "https://www.investinspain.org/en/guide-business/annex1",
    },
    {
      title: "ICEX — employment and social-security framework",
      url: "https://www.investinspain.org/en/guide-business/chapter5",
    },
  ],
  italy: [
    {
      title: "Normattiva — consolidated Italian legislation",
      url: "https://www.normattiva.it/",
    },
    {
      title: "Registro Imprese — business register",
      url: "https://www.registroimprese.it/",
    },
    {
      title: "Impresa in un giorno — municipal business procedures",
      url: "https://www.impresainungiorno.gov.it/",
    },
  ],
  malaysia: [
    {
      title: "SSM — Companies Act 2016 framework",
      url: "https://www.ssm.com.my/Pages/Legal_Framework/Companies-Act-2016.aspx",
    },
    {
      title: "HASiL — tax legislation",
      url: "https://www.hasil.gov.my/en/perundangan/akta/",
    },
    {
      title: "Royal Malaysian Customs — SST guidance",
      url: "https://mysst.customs.gov.my/",
    },
  ],
  china: [
    {
      title: "Chinese Government — investment services",
      url: "https://english.www.gov.cn/services/investment/",
    },
    {
      title: "National People’s Congress — laws and legislation",
      url: "https://en.npc.gov.cn.cdurl.cn/",
    },
    {
      title: "State Taxation Administration — tax system and current VAT Law",
      url: "https://www.chinatax.gov.cn/eng/c101270/c101271/c5157953/content.html",
    },
  ],
};
