import type { Bracket, Country } from "../data/countries";
export type TaxLine = {
  label: string;
  amount: number;
  rate?: number;
  base?: number;
};
export function progressive(income: number, brackets: Bracket[]) {
  let lower = 0;
  const lines: TaxLine[] = [];
  for (const b of brackets) {
    const base = Math.max(0, Math.min(income, b.upTo) - lower);
    if (base > 0)
      lines.push({
        label: `${lower.toLocaleString("en-US")}–${Number.isFinite(b.upTo) ? b.upTo.toLocaleString("en-US") : "above"}`,
        base,
        rate: b.rate,
        amount: (base * b.rate) / 100,
      });
    lower = b.upTo;
  }
  return { tax: lines.reduce((sum, l) => sum + l.amount, 0), lines };
}
export function germanTax(income: number) {
  const x = Math.floor(income),
    y = (x - 12348) / 10000,
    z = (x - 17799) / 10000;
  return Math.floor(
    x <= 12348
      ? 0
      : x <= 17799
        ? (914.51 * y + 1400) * y
        : x <= 69878
          ? (173.1 * z + 2397) * z + 1034.87
          : x <= 277825
            ? 0.42 * x - 11135.63
            : 0.45 * x - 19470.38,
  );
}
export function calculateIncome(c: Country, income: number) {
  if (!Number.isFinite(income) || income < 0 || income > 1e12)
    throw new Error("Enter a finite annual amount from 0 to 1 trillion.");
  if (c.maxIncome && income > c.maxIncome)
    throw new Error(
      `This model supports annual income up to ${c.currency} ${c.maxIncome.toLocaleString("en-US")}. Higher-income rules are outside its scope.`,
    );
  const taxable =
    c.model === "japan"
      ? Math.floor(income / 1000) * 1000
      : c.model === "germany"
        ? Math.floor(income)
        : income;
  const result = progressive(taxable, c.brackets);
  let tax = result.tax;
  if (c.model === "germany") {
    tax = germanTax(taxable);
    result.lines.push({
      label: "§32a statutory formula (whole-euro rounding)",
      amount: tax,
    });
  }
  if (c.model === "india") {
    const rebate =
      taxable <= 1200000 ? tax : Math.max(0, tax - (taxable - 1200000));
    if (rebate)
      result.lines.push({
        label:
          taxable <= 1200000
            ? "Section 87A rebate"
            : "Section 87A marginal relief",
        amount: -rebate,
      });
    tax -= rebate;
    result.lines.push({
      label: "Health and education cess (4% of tax after rebate)",
      amount: tax * 0.04,
    });
    tax *= 1.04;
  }
  if (c.model === "japan") {
    const surtax = Math.floor(tax * 0.021);
    result.lines.push({
      label: "Reconstruction surtax (2.1%)",
      amount: surtax,
    });
    tax += surtax;
  }
  if (c.model === "south-africa") {
    const rebate = Math.min(tax, 17820);
    result.lines.push({ label: "Primary rebate — under 65", amount: -rebate });
    tax -= rebate;
  }
  return {
    tax,
    taxable,
    lines: result.lines,
    effective: income ? (tax / income) * 100 : 0,
    remaining: income - tax,
  };
}
export function calculateSales(
  amount: number,
  rate: number,
  inclusive: boolean,
) {
  if (
    !Number.isFinite(amount) ||
    amount < 0 ||
    amount > 1e12 ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    rate > 100
  )
    throw new Error(
      "Enter an amount from 0 to 1 trillion and a rate from 0% to 100%.",
    );
  const net = inclusive ? amount / (1 + rate / 100) : amount;
  const tax = inclusive ? amount - net : (net * rate) / 100;
  return { net, tax, gross: inclusive ? amount : net + tax };
}
export const money = (n: number, c: Country) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: c.currency,
    maximumFractionDigits: c.currency === "JPY" ? 0 : 2,
  }).format(n);
