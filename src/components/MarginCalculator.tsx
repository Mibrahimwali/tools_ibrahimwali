import { useMemo, useState } from "react";
import {
  calcSummary,
  calculateMargin,
  formatMoney,
  type MarginMode,
} from "../lib/business-calc";
import type { TaxKind } from "../lib/invoice";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";

export default function MarginCalculator() {
  const [currency, setCurrency] = useState("");
  const [cost, setCost] = useState("80");
  const [mode, setMode] = useState<MarginMode>("markup");
  const [markupKind, setMarkupKind] = useState<TaxKind>("percent");
  const [markupValue, setMarkupValue] = useState("25");
  const [targetMargin, setTargetMargin] = useState("20");
  const [discountKind, setDiscountKind] = useState<"none" | TaxKind>("none");
  const [discountValue, setDiscountValue] = useState("");
  const result = useMemo(
    () =>
      calculateMargin({
        cost,
        mode,
        markupKind,
        markupValue,
        targetMargin,
        discountKind,
        discountValue,
      }),
    [
      cost,
      mode,
      markupKind,
      markupValue,
      targetMargin,
      discountKind,
      discountValue,
    ],
  );
  const summary = calcSummary(result, currency, "Selling price");

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Price from cost</h2>
        <div className="form-grid">
          <Field label="Cost" hint="What you pay before markup or margin.">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />
          </Field>
          <Field label="Currency label" hint="Optional. Shown beside every amount.">
            <input
              type="text"
              maxLength={8}
              value={currency}
              placeholder="USD"
              onChange={(e) => setCurrency(e.target.value)}
            />
          </Field>
          <Field
            label="Pricing method"
            hint="Markup is profit divided by cost. Margin is profit divided by price."
          >
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as MarginMode)}
            >
              <option value="markup">Add a markup</option>
              <option value="target-margin">Set a target margin</option>
            </select>
          </Field>
          {mode === "markup" ? (
            <>
              <Field label="Markup type">
                <select
                  value={markupKind}
                  onChange={(e) => setMarkupKind(e.target.value as TaxKind)}
                >
                  <option value="percent">Percent (%)</option>
                  <option value="amount">Amount</option>
                </select>
              </Field>
              <Field label={markupKind === "percent" ? "Markup percent" : "Markup amount"}>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={markupValue}
                  onChange={(e) => setMarkupValue(e.target.value)}
                />
              </Field>
            </>
          ) : (
            <Field
              label="Target margin"
              hint="Must be less than 100%. Price = cost ÷ (1 − margin)."
            >
              <input
                type="number"
                min="0"
                max="99.99"
                step="0.01"
                inputMode="decimal"
                value={targetMargin}
                onChange={(e) => setTargetMargin(e.target.value)}
              />
            </Field>
          )}
          <Field label="Discount type">
            <select
              value={discountKind}
              onChange={(e) =>
                setDiscountKind(e.target.value as "none" | TaxKind)
              }
            >
              <option value="none">None</option>
              <option value="percent">Percent (%)</option>
              <option value="amount">Amount</option>
            </select>
          </Field>
          <Field label="Discount">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={discountValue}
              disabled={discountKind === "none"}
              onChange={(e) => setDiscountValue(e.target.value)}
            />
          </Field>
        </div>
        {result.ready && (
          <div className="metrics" aria-live="polite">
            <div>
              <strong>{formatMoney(result.profitCents, currency)}</strong>
              <span>Profit</span>
            </div>
            <div>
              <strong>
                {result.markupPercent === null
                  ? "—"
                  : `${result.markupPercent.toFixed(2)}%`}
              </strong>
              <span>Markup</span>
            </div>
            <div>
              <strong>
                {result.marginPercent === null
                  ? "—"
                  : `${result.marginPercent.toFixed(2)}%`}
              </strong>
              <span>Margin</span>
            </div>
          </div>
        )}
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter a cost and a markup or target margin to see the selling price."
        helper="A 25% markup on 80 is a price of 100 and a 20% margin. Discount is applied after the price is set."
        summary={summary}
        copyLabel="Copy selling price"
      />
    </div>
  );
}
