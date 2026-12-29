import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  calcSummary,
  calculateFreelanceRate,
  formatMoney,
  type CostLineInput,
} from "../lib/business-calc";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";

type CostRow = CostLineInput & { id: string };
let nextId = 1;

export default function FreelanceRateCalculator() {
  const [currency, setCurrency] = useState("");
  const [income, setIncome] = useState("60000");
  const [overheads, setOverheads] = useState<CostRow[]>([
    { id: "oh-1", name: "Tools", value: "" },
  ]);
  const [taxBuffer, setTaxBuffer] = useState("");
  const [days, setDays] = useState("200");
  const [hours, setHours] = useState("8");
  const result = useMemo(
    () =>
      calculateFreelanceRate({
        income,
        overheads: overheads.map(({ name, value }) => ({ name, value })),
        taxBuffer,
        days,
        hours,
      }),
    [income, overheads, taxBuffer, days, hours],
  );
  const summary = calcSummary(result, currency, "Hourly rate");

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Rate inputs</h2>
        <div className="form-grid">
          <Field
            label="Target yearly income"
            hint="The amount you want to keep before overhead."
          >
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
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
        </div>
        <div className="invoice-taxes">
          {overheads.map((row, index) => (
            <fieldset className="invoice-tax" key={row.id}>
              <legend>Overhead {index + 1}</legend>
              <div className="form-grid">
                <Field label="Overhead name">
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) =>
                      setOverheads((rows) =>
                        rows.map((item) =>
                          item.id === row.id
                            ? { ...item, name: e.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                </Field>
                <Field label="Yearly amount">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={row.value}
                    onChange={(e) =>
                      setOverheads((rows) =>
                        rows.map((item) =>
                          item.id === row.id
                            ? { ...item, value: e.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                </Field>
              </div>
              <button
                type="button"
                className="button secondary"
                aria-label={`Remove overhead ${index + 1}`}
                onClick={() =>
                  setOverheads((rows) =>
                    rows.filter((item) => item.id !== row.id),
                  )
                }
              >
                <Minus size={16} aria-hidden="true" />
                Remove overhead
              </button>
            </fieldset>
          ))}
        </div>
        <div className="actions">
          <button
            type="button"
            className="button"
            onClick={() => {
              nextId += 1;
              setOverheads((rows) => [
                ...rows,
                { id: `oh-${nextId}`, name: "", value: "" },
              ]);
            }}
          >
            <Plus size={16} aria-hidden="true" />
            Add overhead
          </button>
        </div>
        <div className="form-grid">
          <Field
            label="Tax buffer"
            hint="Optional. Percent of receipts to set aside. Must be less than 100%."
          >
            <input
              type="number"
              min="0"
              max="99.99"
              step="0.01"
              inputMode="decimal"
              value={taxBuffer}
              onChange={(e) => setTaxBuffer(e.target.value)}
            />
          </Field>
          <Field label="Billable days per year">
            <input
              type="number"
              min="0"
              step="1"
              inputMode="decimal"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </Field>
          <Field label="Hours per day">
            <input
              type="number"
              min="0"
              step="0.25"
              inputMode="decimal"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </Field>
        </div>
        {result.ready && (
          <div className="metrics" aria-live="polite">
            <div>
              <strong>{formatMoney(result.dayRateCents, currency)}</strong>
              <span>Day rate</span>
            </div>
            <div>
              <strong>{formatMoney(result.hourlyRateCents, currency)}</strong>
              <span>Hourly rate</span>
            </div>
          </div>
        )}
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter a target income, billable days, and hours per day to see a rate."
        helper="The day rate divides the needed yearly amount by billable days. Use that figure as the service fee on an invoice."
        summary={summary}
        copyLabel="Copy hourly rate"
      />
    </div>
  );
}
