import {
  formatMoney,
  parseNonNegative,
  toCents,
  type TaxBase,
  type TaxKind,
} from "./invoice";

export type CalcStep = {
  key: string;
  label: string;
  detail: string;
  addedCents: number;
  runningCents: number;
  kind?: "money" | "count";
};

export type CalcResult = {
  ready: boolean;
  error: string;
  steps: CalcStep[];
  totalCents: number;
};

function formatStepAmount(
  value: number,
  currency: string,
  kind: CalcStep["kind"] = "money",
) {
  return kind === "count" ? String(value) : formatMoney(value, currency);
}

export type QuoteLineInput = {
  name: string;
  qty: string;
  price: string;
  discountKind: "none" | TaxKind;
  discountValue: string;
};

export type QuoteTaxInput = {
  name: string;
  kind: TaxKind;
  value: string;
  base?: TaxBase;
};

export type MarginMode = "markup" | "target-margin";

export type CostLineInput = {
  name: string;
  value: string;
};

export type DiscountLineInput = {
  name: string;
  kind: TaxKind;
  value: string;
};

function fail(error: string): CalcResult {
  return { ready: false, error, steps: [], totalCents: 0 };
}

function empty(): CalcResult {
  return { ready: false, error: "", steps: [], totalCents: 0 };
}

function named(value: string, fallback: string) {
  return value.trim() || fallback;
}

function percentOf(cents: number, percent: number) {
  return Math.round((cents * percent) / 100);
}

export function calcSummary(
  result: CalcResult,
  currency = "",
  totalLabel = "Total",
): string {
  if (!result.ready) return "";
  const lines = result.steps.map((step, index) => {
    if (index === 0) {
      return `${step.label}: ${formatStepAmount(step.runningCents, currency, step.kind)}`;
    }
    const sign = step.addedCents < 0 ? "−" : "+";
    return `${step.label} (${step.detail}): ${sign}${formatStepAmount(Math.abs(step.addedCents), currency, step.kind)} → ${formatStepAmount(step.runningCents, currency, step.kind)}`;
  });
  lines.push(`${totalLabel}: ${formatMoney(result.totalCents, currency)}`);
  return lines.join("\n");
}

export function calculateQuote(
  lines: QuoteLineInput[],
  taxes: QuoteTaxInput[],
): CalcResult {
  const steps: CalcStep[] = [];
  let running = 0;
  let filled = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const blank =
      !line.qty.trim() && !line.price.trim() && !line.discountValue.trim();
    if (blank) continue;
    const qty = parseNonNegative(line.qty);
    const price = parseNonNegative(line.price);
    if (!line.qty.trim() || !line.price.trim()) continue;
    if (qty === null || price === null) {
      return fail(
        `Enter a quantity and unit price of zero or more for ${named(line.name, `Item ${i + 1}`)}.`,
      );
    }
    const gross = toCents(qty * price);
    let discount = 0;
    if (line.discountKind !== "none" && line.discountValue.trim()) {
      const parsed = parseNonNegative(line.discountValue);
      if (parsed === null) {
        return fail(
          `Enter a valid discount for ${named(line.name, `Item ${i + 1}`)}.`,
        );
      }
      discount =
        line.discountKind === "percent" ? percentOf(gross, parsed) : toCents(parsed);
      if (discount > gross) {
        return fail(
          `The discount on ${named(line.name, `Item ${i + 1}`)} is larger than the line amount.`,
        );
      }
    }
    const net = gross - discount;
    running += net;
    filled += 1;
    const detail =
      discount > 0
        ? `${qty} × ${price} minus discount`
        : `${qty} × ${price}`;
    steps.push({
      key: `line-${i}`,
      label: named(line.name, `Item ${i + 1}`),
      detail,
      addedCents: net,
      runningCents: running,
    });
  }

  if (!filled) return empty();
  const subtotal = running;

  for (let i = 0; i < taxes.length; i++) {
    const tax = taxes[i];
    if (!tax.value.trim()) continue;
    const parsed = parseNonNegative(tax.value);
    if (parsed === null) {
      return fail(
        `Enter a valid ${tax.kind === "percent" ? "percent" : "amount"} for ${named(tax.name, `Tax ${i + 1}`)}.`,
      );
    }
    const base = tax.base === "running" ? "running" : "fee";
    const percentBase = base === "running" ? running : subtotal;
    const added =
      tax.kind === "percent" ? percentOf(percentBase, parsed) : toCents(parsed);
    running += added;
    steps.push({
      key: `tax-${i}`,
      label: named(tax.name, `Tax ${i + 1}`),
      detail:
        tax.kind === "percent"
          ? base === "running"
            ? `${parsed}% of current total`
            : `${parsed}% of quote subtotal`
          : "Fixed amount",
      addedCents: added,
      runningCents: running,
    });
  }

  return { ready: true, error: "", steps, totalCents: running };
}

export function calculateMargin(input: {
  cost: string;
  mode: MarginMode;
  markupKind: TaxKind;
  markupValue: string;
  targetMargin: string;
  discountKind: "none" | TaxKind;
  discountValue: string;
}): CalcResult & {
  profitCents: number;
  markupPercent: number | null;
  marginPercent: number | null;
} {
  const blank = {
    profitCents: 0,
    markupPercent: null,
    marginPercent: null,
  };
  const cost = parseNonNegative(input.cost);
  if (input.cost.trim() && cost === null) {
    return { ...fail("Enter a cost of zero or more."), ...blank };
  }
  if (cost === null) return { ...empty(), ...blank };

  const costCents = toCents(cost);
  const steps: CalcStep[] = [
    {
      key: "cost",
      label: "Cost",
      detail: "Starting amount",
      addedCents: costCents,
      runningCents: costCents,
    },
  ];
  let price = costCents;

  if (input.mode === "markup") {
    if (!input.markupValue.trim()) return { ...empty(), ...blank };
    const markup = parseNonNegative(input.markupValue);
    if (markup === null) {
      return { ...fail("Enter a markup of zero or more."), ...blank };
    }
    const added =
      input.markupKind === "percent"
        ? percentOf(costCents, markup)
        : toCents(markup);
    price += added;
    steps.push({
      key: "markup",
      label: "Markup",
      detail:
        input.markupKind === "percent"
          ? `${markup}% of cost`
          : "Fixed amount",
      addedCents: added,
      runningCents: price,
    });
  } else {
    if (!input.targetMargin.trim()) return { ...empty(), ...blank };
    const margin = parseNonNegative(input.targetMargin);
    if (margin === null) {
      return { ...fail("Enter a target margin of zero or more."), ...blank };
    }
    if (margin >= 100) {
      return {
        ...fail("Target margin must be less than 100%."),
        ...blank,
      };
    }
    price = Math.round(costCents / (1 - margin / 100));
    steps.push({
      key: "margin-price",
      label: "Price for target margin",
      detail: `${margin}% margin`,
      addedCents: price - costCents,
      runningCents: price,
    });
  }

  if (input.discountKind !== "none" && input.discountValue.trim()) {
    const discount = parseNonNegative(input.discountValue);
    if (discount === null) {
      return { ...fail("Enter a valid discount."), ...blank };
    }
    const cut =
      input.discountKind === "percent"
        ? percentOf(price, discount)
        : toCents(discount);
    if (cut > price) {
      return { ...fail("The discount is larger than the selling price."), ...blank };
    }
    price -= cut;
    steps.push({
      key: "discount",
      label: "Discount",
      detail:
        input.discountKind === "percent"
          ? `${discount}% of price`
          : "Fixed amount",
      addedCents: -cut,
      runningCents: price,
    });
  }

  const profitCents = price - costCents;
  const markupPercent = costCents === 0 ? null : (profitCents / costCents) * 100;
  const marginPercent = price === 0 ? null : (profitCents / price) * 100;
  return {
    ready: true,
    error: "",
    steps,
    totalCents: price,
    profitCents,
    markupPercent,
    marginPercent,
  };
}

export function calculateBreakEven(input: {
  costs: CostLineInput[];
  price: string;
  variable: string;
  volume: string;
}): CalcResult & {
  units: number | null;
  unitsExact: number | null;
  contributionCents: number;
  volumeProfitCents: number | null;
} {
  const blank = {
    units: null,
    unitsExact: null,
    contributionCents: 0,
    volumeProfitCents: null,
  };
  let fixed = 0;
  const steps: CalcStep[] = [];
  let filled = 0;
  for (let i = 0; i < input.costs.length; i++) {
    const cost = input.costs[i];
    if (!cost.value.trim()) continue;
    const parsed = parseNonNegative(cost.value);
    if (parsed === null) {
      return {
        ...fail(`Enter a fixed cost of zero or more for ${named(cost.name, `Cost ${i + 1}`)}.`),
        ...blank,
      };
    }
    const cents = toCents(parsed);
    fixed += cents;
    filled += 1;
    steps.push({
      key: `cost-${i}`,
      label: named(cost.name, `Cost ${i + 1}`),
      detail: "Fixed cost",
      addedCents: cents,
      runningCents: fixed,
    });
  }
  if (!filled) return { ...empty(), ...blank };

  if (!input.price.trim() || !input.variable.trim()) {
    return { ...empty(), ...blank, steps, totalCents: fixed };
  }
  const price = parseNonNegative(input.price);
  const variable = parseNonNegative(input.variable);
  if (price === null || variable === null) {
    return {
      ...fail("Enter a price and variable cost of zero or more."),
      ...blank,
    };
  }
  const priceCents = toCents(price);
  const variableCents = toCents(variable);
  const contribution = priceCents - variableCents;
  steps.push({
    key: "contribution",
    label: "Contribution per unit",
    detail: "Price minus variable cost",
    addedCents: contribution,
    runningCents: contribution,
  });
  if (contribution <= 0) {
    return {
      ...fail("Price must be higher than variable cost to break even."),
      ...blank,
      steps,
      contributionCents: contribution,
    };
  }
  const unitsExact = fixed / contribution;
  const units = Math.ceil(unitsExact - 1e-9);
  const revenue = units * priceCents;
  steps.push({
    key: "units",
    label: "Break-even units",
    detail: `${unitsExact.toFixed(2)} units before rounding up`,
    addedCents: units,
    runningCents: units,
    kind: "count",
  });
  steps.push({
    key: "revenue",
    label: "Break-even revenue",
    detail: `${units} × price`,
    addedCents: revenue,
    runningCents: revenue,
  });

  let volumeProfitCents: number | null = null;
  if (input.volume.trim()) {
    const volume = parseNonNegative(input.volume);
    if (volume === null) {
      return { ...fail("Enter a sales volume of zero or more."), ...blank };
    }
    volumeProfitCents = Math.round(volume * contribution) - fixed;
    steps.push({
      key: "volume",
      label: "Profit at planned volume",
      detail: `${volume} units`,
      addedCents: volumeProfitCents,
      runningCents: volumeProfitCents,
    });
  }

  return {
    ready: true,
    error: "",
    steps,
    totalCents: revenue,
    units,
    unitsExact,
    contributionCents: contribution,
    volumeProfitCents,
  };
}

export function calculateFreelanceRate(input: {
  income: string;
  overheads: CostLineInput[];
  taxBuffer: string;
  days: string;
  hours: string;
}): CalcResult & { dayRateCents: number; hourlyRateCents: number } {
  const blank = { dayRateCents: 0, hourlyRateCents: 0 };
  const income = parseNonNegative(input.income);
  if (input.income.trim() && income === null) {
    return { ...fail("Enter a target income of zero or more."), ...blank };
  }
  if (income === null) return { ...empty(), ...blank };

  let running = toCents(income);
  const steps: CalcStep[] = [
    {
      key: "income",
      label: "Target income",
      detail: "Starting amount",
      addedCents: running,
      runningCents: running,
    },
  ];
  for (let i = 0; i < input.overheads.length; i++) {
    const row = input.overheads[i];
    if (!row.value.trim()) continue;
    const parsed = parseNonNegative(row.value);
    if (parsed === null) {
      return {
        ...fail(`Enter an overhead of zero or more for ${named(row.name, `Overhead ${i + 1}`)}.`),
        ...blank,
      };
    }
    const cents = toCents(parsed);
    running += cents;
    steps.push({
      key: `overhead-${i}`,
      label: named(row.name, `Overhead ${i + 1}`),
      detail: "Yearly overhead",
      addedCents: cents,
      runningCents: running,
    });
  }

  if (input.taxBuffer.trim()) {
    const tax = parseNonNegative(input.taxBuffer);
    if (tax === null) {
      return { ...fail("Enter a tax buffer of zero or more."), ...blank };
    }
    if (tax >= 100) {
      return { ...fail("Tax buffer must be less than 100%."), ...blank };
    }
    const gross = Math.round(running / (1 - tax / 100));
    steps.push({
      key: "tax",
      label: "Tax buffer",
      detail: `${tax}% set aside`,
      addedCents: gross - running,
      runningCents: gross,
    });
    running = gross;
  }

  if (!input.days.trim() || !input.hours.trim()) return { ...empty(), ...blank };
  const days = parseNonNegative(input.days);
  const hours = parseNonNegative(input.hours);
  if (days === null || hours === null || days === 0 || hours === 0) {
    return {
      ...fail("Enter billable days and hours per day greater than zero."),
      ...blank,
    };
  }
  const dayRateCents = Math.round(running / days);
  const hourlyRateCents = Math.round(dayRateCents / hours);
  steps.push({
    key: "day",
    label: "Day rate",
    detail: `${days} billable days`,
    addedCents: dayRateCents,
    runningCents: dayRateCents,
  });
  steps.push({
    key: "hour",
    label: "Hourly rate",
    detail: `${hours} hours per day`,
    addedCents: hourlyRateCents,
    runningCents: hourlyRateCents,
  });
  return {
    ready: true,
    error: "",
    steps,
    totalCents: hourlyRateCents,
    dayRateCents,
    hourlyRateCents,
  };
}

export function calculateDiscountStack(
  priceRaw: string,
  discounts: DiscountLineInput[],
): CalcResult {
  const price = parseNonNegative(priceRaw);
  if (priceRaw.trim() && price === null) {
    return fail("Enter a price of zero or more.");
  }
  if (price === null) return empty();
  let running = toCents(price);
  const steps: CalcStep[] = [
    {
      key: "price",
      label: "Original price",
      detail: "Starting amount",
      addedCents: running,
      runningCents: running,
    },
  ];
  for (let i = 0; i < discounts.length; i++) {
    const row = discounts[i];
    if (!row.value.trim()) continue;
    const parsed = parseNonNegative(row.value);
    if (parsed === null) {
      return fail(
        `Enter a valid ${row.kind === "percent" ? "percent" : "amount"} for ${named(row.name, `Discount ${i + 1}`)}.`,
      );
    }
    const cut =
      row.kind === "percent" ? percentOf(running, parsed) : toCents(parsed);
    if (cut > running) {
      return fail(
        `${named(row.name, `Discount ${i + 1}`)} is larger than the current price.`,
      );
    }
    running -= cut;
    steps.push({
      key: `discount-${i}`,
      label: named(row.name, `Discount ${i + 1}`),
      detail:
        row.kind === "percent" ? `${parsed}% of current price` : "Fixed amount",
      addedCents: -cut,
      runningCents: running,
    });
  }
  return { ready: true, error: "", steps, totalCents: running };
}

export function calculatePaymentSchedule(input: {
  total: string;
  depositKind: TaxKind;
  depositValue: string;
  installments: string;
  feePercent: string;
}): CalcResult & { installmentCents: number } {
  const blank = { installmentCents: 0 };
  const total = parseNonNegative(input.total);
  if (input.total.trim() && total === null) {
    return { ...fail("Enter an invoice total of zero or more."), ...blank };
  }
  if (total === null) return { ...empty(), ...blank };
  const totalCents = toCents(total);
  const steps: CalcStep[] = [
    {
      key: "total",
      label: "Invoice total",
      detail: "Starting amount",
      addedCents: totalCents,
      runningCents: totalCents,
    },
  ];
  let remaining = totalCents;
  if (input.depositValue.trim()) {
    const deposit = parseNonNegative(input.depositValue);
    if (deposit === null) {
      return { ...fail("Enter a deposit of zero or more."), ...blank };
    }
    const paid =
      input.depositKind === "percent"
        ? percentOf(totalCents, deposit)
        : toCents(deposit);
    if (paid > totalCents) {
      return { ...fail("The deposit is larger than the invoice total."), ...blank };
    }
    remaining -= paid;
    steps.push({
      key: "deposit",
      label: "Deposit",
      detail:
        input.depositKind === "percent"
          ? `${deposit}% of total`
          : "Fixed amount",
      addedCents: -paid,
      runningCents: remaining,
    });
  }
  if (input.feePercent.trim()) {
    const fee = parseNonNegative(input.feePercent);
    if (fee === null) {
      return { ...fail("Enter a fee percent of zero or more."), ...blank };
    }
    const added = percentOf(remaining, fee);
    remaining += added;
    steps.push({
      key: "fee",
      label: "Installment fee",
      detail: `${fee}% of remaining balance`,
      addedCents: added,
      runningCents: remaining,
    });
  }
  if (!input.installments.trim()) return { ...empty(), ...blank };
  const count = Number(input.installments);
  if (!Number.isInteger(count) || count < 1) {
    return {
      ...fail("Enter a whole number of installments, at least 1."),
      ...blank,
    };
  }
  const base = Math.floor(remaining / count);
  let leftover = remaining - base * count;
  let installmentCents = 0;
  for (let i = 0; i < count; i++) {
    const pay = base + (leftover > 0 ? 1 : 0);
    if (leftover > 0) leftover -= 1;
    if (i === 0) installmentCents = pay;
    remaining -= pay;
    steps.push({
      key: `pay-${i}`,
      label: `Payment ${i + 1}`,
      detail: "Installment",
      addedCents: -pay,
      runningCents: remaining,
    });
  }
  return {
    ready: true,
    error: "",
    steps,
    totalCents: installmentCents,
    installmentCents,
  };
}

export { formatMoney };
