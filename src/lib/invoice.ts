export type TaxKind = "percent" | "amount";
export type TaxBase = "fee" | "running";

export type InvoiceTaxInput = {
  name: string;
  kind: TaxKind;
  value: string;
  base?: TaxBase;
};

export type InvoiceStep = {
  key: string;
  label: string;
  detail: string;
  addedCents: number;
  runningCents: number;
};

export type InvoiceResult = {
  ready: boolean;
  error: string;
  steps: InvoiceStep[];
  totalCents: number;
};

export function parseNonNegative(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function formatMoney(cents: number, currency = ""): string {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
  const code = currency.trim();
  return code ? `${code} ${formatted}` : formatted;
}

function taxLabel(tax: InvoiceTaxInput, index: number): string {
  const named = tax.name.trim();
  return named || `Tax ${index + 1}`;
}

export function calculateInvoice(
  feeRaw: string,
  taxes: InvoiceTaxInput[],
): InvoiceResult {
  const fee = parseNonNegative(feeRaw);
  if (feeRaw.trim() && fee === null) {
    return {
      ready: false,
      error: "Enter a service fee of zero or more.",
      steps: [],
      totalCents: 0,
    };
  }
  if (fee === null) {
    return { ready: false, error: "", steps: [], totalCents: 0 };
  }

  const feeCents = toCents(fee);
  const steps: InvoiceStep[] = [
    {
      key: "fee",
      label: "Service fee",
      detail: "Starting amount",
      addedCents: feeCents,
      runningCents: feeCents,
    },
  ];
  let running = feeCents;

  for (let i = 0; i < taxes.length; i++) {
    const tax = taxes[i];
    if (!tax.value.trim()) continue;
    const parsed = parseNonNegative(tax.value);
    if (parsed === null) {
      return {
        ready: false,
        error: `Enter a valid ${tax.kind === "percent" ? "percent" : "amount"} for ${taxLabel(tax, i)}.`,
        steps: [],
        totalCents: 0,
      };
    }
    const base = tax.base === "running" ? "running" : "fee";
    const percentBase = base === "running" ? running : feeCents;
    const addedCents =
      tax.kind === "percent"
        ? Math.round((percentBase * parsed) / 100)
        : toCents(parsed);
    running += addedCents;
    const detail =
      tax.kind === "percent"
        ? base === "running"
          ? `${parsed}% of current total`
          : `${parsed}% of service fee`
        : "Fixed amount";
    steps.push({
      key: `tax-${i}`,
      label: taxLabel(tax, i),
      detail,
      addedCents,
      runningCents: running,
    });
  }

  return { ready: true, error: "", steps, totalCents: running };
}

export function moveTaxRow<T>(rows: T[], from: number, to: number): T[] {
  if (
    from === to ||
    from < 0 ||
    to < 0 ||
    from >= rows.length ||
    to >= rows.length
  ) {
    return rows;
  }
  const next = [...rows];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function invoiceSummary(
  result: InvoiceResult,
  currency = "",
): string {
  if (!result.ready) return "";
  const lines = result.steps.map((step, index) => {
    if (index === 0) {
      return `${step.label}: ${formatMoney(step.runningCents, currency)}`;
    }
    return `${step.label} (${step.detail}): +${formatMoney(step.addedCents, currency)} → ${formatMoney(step.runningCents, currency)}`;
  });
  lines.push(`Total: ${formatMoney(result.totalCents, currency)}`);
  return lines.join("\n");
}
