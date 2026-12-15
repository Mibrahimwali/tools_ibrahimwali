import type { ToolDefinition } from "./tools";
import { COUNTRIES, incomeSlug, salesSlug, countryForTool } from "./countries";
import { calculateIncome, calculateSales, money } from "../lib/tax";
export const TAX_TOOLS: ToolDefinition[] = COUNTRIES.flatMap((c) =>
  (["income", "sales"] as const).map((kind) => {
    const income = kind === "income",
      name = `${c.name} ${income ? "Income Tax" : c.salesName} Calculator`;
    return {
      slug: income ? incomeSlug(c) : salesSlug(c),
      name,
      shortName: name,
      category: "tax",
      icon: "calculator",
      tagline: income
        ? `${c.year}. A transparent estimate for ${c.profile.toLowerCase()}.`
        : `Add or remove ${c.salesName.toLowerCase()} with a visible price breakdown.`,
      description: income
        ? `Estimate ${c.name} income tax for ${c.year}. ${c.profile}. See the calculation, brackets, assumptions and official sources.`
        : `Calculate ${c.name} ${c.salesName.toLowerCase()} from tax-exclusive or tax-inclusive prices. Compare rate presets, reverse tax and check official guidance.`,
      keywords: `${c.name} ${income ? "income tax calculator, taxable income, tax brackets" : `${c.salesName} calculator, sales tax calculator, reverse tax, tax inclusive`}, ${c.currency}, ${c.year}`,
      related: [income ? salesSlug(c) : incomeSlug(c), "percentage-calculator"],
      howTo: income
        ? [
            `Check the ${c.year} tax period and the supported profile: ${c.profile}.`,
            `Choose monthly or annual income, then enter the amount in ${c.currency} on the stated taxable basis. Monthly income is multiplied by 12. Do not enter gross pay unless it already matches that basis.`,
            `Read the annual tax and calculation breakdown; use the monthly view only as an annual amount divided by twelve.`,
            `Check exclusions and official sources before using the estimate in a budget or return.`,
          ]
        : [
            `Choose the ${c.name} rate that applies to your transaction, or enter a verified custom rate.`,
            `Enter the price in ${c.currency} and choose whether it already includes tax.`,
            `Read net price, tax amount and total. Use the rate source to check product and location eligibility.`,
            `Copy the breakdown for your working notes; confirm invoice rounding and registration rules separately.`,
          ],
      benefits: [
        "No account or upload",
        "Visible calculation method",
        "Official source links",
        "Country-specific scope",
      ],
      faqs: income
        ? [
            {
              question: `Which tax year does the ${c.name} income tax calculator use?`,
              answer: `${c.year}. ${c.incomeNote}`,
            },
            {
              question: "Should I enter gross salary or taxable income?",
              answer: `Enter ${c.basis.toLowerCase()}. Choose monthly or annual input. Monthly amounts are multiplied by 12 before the annual tax schedule is applied. The tool does not automatically establish your eligible deductions, residence or filing status.`,
            },
            {
              question: `Is this my complete ${c.name} take-home pay?`,
              answer: `No. ${c.excluded} The remaining-income figure subtracts only the modeled tax, not all payroll deductions.`,
            },
            {
              question: "Does a higher bracket tax all my income at that rate?",
              answer:
                c.model === "germany"
                  ? "Germany’s progression zones use statutory formulas. The amount follows §32a rather than applying the highest rate to all taxable income."
                  : "No. Progressive bands apply their rates to the income within each band. Rebates and surtaxes, where explicitly supported, are shown as separate adjustments.",
            },
            {
              question: "Are my income details saved or sent to analytics?",
              answer:
                "The calculation runs in your browser. Inputs are not placed in the URL or local storage, and the workspace is masked for optional session recordings. Copy only the details you want to retain.",
            },
          ]
        : [
            {
              question: `What ${c.salesName} rate should I use in ${c.name}?`,
              answer: c.salesNote,
            },
            {
              question: "How do I remove tax from a tax-inclusive price?",
              answer:
                "Divide the total by 1 plus the rate divided by 100. Subtract that net price from the total to find the tax. Subtracting the percentage directly from the total gives the wrong answer.",
            },
            {
              question: "Does a 0% rate mean the supply is exempt?",
              answer:
                "No. Zero rating, exemption, out-of-scope supplies and reverse charge can have different registration, invoicing and input-tax consequences. A mathematical zero rate does not classify a transaction.",
            },
            {
              question: "Can this calculate the tax due on my business return?",
              answer:
                "No. It calculates tax on one price. It does not calculate registration thresholds, input credits, customs, special levies, exemptions or the net liability on a return.",
            },
            {
              question: "Why can the invoice differ by a cent?",
              answer:
                "This tool calculates with unrounded values, then formats each displayed result in the currency’s usual precision. A required line-by-line or invoice-level rounding method can produce a different total.",
            },
          ],
    };
  }),
);
export function taxGuide(slug: string) {
  const c = countryForTool(slug);
  if (!c) return undefined;
  const income = slug === incomeSlug(c);
  const exampleIncome = Math.min(
    c.maxIncome || Infinity,
    c.brackets.find((x) => x.rate > 0 && Number.isFinite(x.upTo))?.upTo ||
      50000,
  );
  const estimate = calculateIncome(c, exampleIncome),
    sale = calculateSales(1000, c.salesRates[0].rate, false);
  return {
    slug: `${slug}-guide`,
    toolSlug: slug,
    title: income
      ? `${c.name} income tax explained: ${c.year}`
      : `How to add and remove ${c.name} ${c.salesName}`,
    description: income
      ? `Understand the ${c.name} tax schedule for ${c.year}, with a worked example, taxable-income definition and the deductions this model leaves out.`
      : `A practical ${c.name} ${c.salesName} guide: choosing a rate, checking tax-inclusive prices and avoiding common invoice mistakes.`,
    sections: [
      {
        heading: income
          ? "Start with the right income figure"
          : "Start with the transaction, not the percentage",
        paragraphs: income
          ? [
              c.incomeNote,
              `The supported profile is ${c.profile.toLowerCase()}. Use ${c.basis.toLowerCase()}. If your circumstances differ, a correct percentage can still give an unsuitable estimate.`,
            ]
          : [
              c.salesNote,
              `Before quoting a price in ${c.currency}, establish who is supplying what, where the supply is taxed and whether the supplier should charge ${c.salesName.toLowerCase()}. The calculator handles arithmetic after those decisions.`,
            ],
      },
      {
        heading: "A worked example",
        paragraphs: income
          ? [
              `For an illustrative ${money(exampleIncome, c)} of annual income on the stated basis, this model calculates ${money(estimate.tax, c)} of modeled tax. The effective rate is ${estimate.effective.toFixed(2)}%. This is an example of the supported schedule, not a typical salary or a personalized tax assessment.`,
              c.model === "germany"
                ? "The German result comes from the statutory progression formula with whole-euro rounding. A band-by-band flat percentage would not reproduce it."
                : "For each band, only the amount above the previous threshold and up to the next threshold is taxed at that band’s percentage. Any supported rebate or additional levy appears in the breakdown.",
            ]
          : [
              `At the first preset rate of ${c.salesRates[0].rate}%, a net price of ${money(1000, c)} produces ${money(sale.tax, c)} in tax and a total of ${money(sale.gross, c)}. This example demonstrates arithmetic, not that a particular product qualifies for that rate.`,
              `To reverse that example, select “Price includes tax” and enter ${money(sale.gross, c)}. The calculation divides by ${1 + c.salesRates[0].rate / 100}, recovering the ${money(1000, c)} net price before display rounding.`,
            ],
      },
      {
        heading: "What to check before you finish",
        paragraphs: income
          ? [
              c.excluded,
              "Taxable income is not always the same as salary, cash received or accounting profit. Check deductions and credits in the official guidance, and use the published period rather than assuming a return’s filing year is the income year.",
            ]
          : [
              `Check the rate source and effective date. ${c.salesNote}`,
              "Keep your original invoice and check its rounding convention. Input-tax recovery, reverse charge and mixed-rate baskets need more than a single price-and-rate calculation.",
            ],
      },
      {
        heading: income
          ? "Use the estimate in a realistic budget"
          : "A repeatable invoicing workflow",
        paragraphs: income
          ? [
              "Keep the modeled tax separate from pension, insurance, social contributions and regional taxes. The monthly figure is annual tax divided by twelve; employers can withhold a different amount under payroll rules.",
              `If you are starting a business in ${c.name}, use the linked business guide to identify the registration and tax authorities. Personal income tax does not establish a company’s tax obligations.`,
            ]
          : [
              "Confirm classification, select the rate, choose inclusive or exclusive pricing and check the three amounts. For several tax rates, calculate each group separately and reconcile the invoice total.",
              `The ${c.name} business guide links the registration route and relevant public authorities. A company certificate alone does not necessarily authorize collecting tax.`,
            ],
      },
    ],
  };
}
