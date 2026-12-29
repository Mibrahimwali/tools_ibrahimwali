import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  calcSummary,
  calculateBreakEven,
  formatMoney,
  type CostLineInput,
} from "../lib/business-calc";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";

type CostRow = CostLineInput & { id: string };
let nextId = 1;

export default function BreakEvenCalculator() {
  const [currency, setCurrency] = useState("");
  const [costs, setCosts] = useState<CostRow[]>([
    { id: "cost-1", name: "Rent", value: "1000" },
  ]);
  const [price, setPrice] = useState("50");
  const [variable, setVariable] = useState("30");
  const [volume, setVolume] = useState("80");
  const result = useMemo(
    () =>
      calculateBreakEven({
        costs: costs.map(({ name, value }) => ({ name, value })),
        price,
        variable,
        volume,
      }),
    [costs, price, variable, volume],
  );
  const summary = calcSummary(result, currency, "Break-even revenue");

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Costs and price</h2>
        <Field label="Currency label" hint="Optional. Shown beside every amount.">
          <input
            type="text"
            maxLength={8}
            value={currency}
            placeholder="USD"
            onChange={(e) => setCurrency(e.target.value)}
          />
        </Field>
        <div className="invoice-taxes">
          {costs.map((cost, index) => (
            <fieldset className="invoice-tax" key={cost.id}>
              <legend>Fixed cost {index + 1}</legend>
              <div className="form-grid">
                <Field label="Cost name">
                  <input
                    type="text"
                    value={cost.name}
                    onChange={(e) =>
                      setCosts((rows) =>
                        rows.map((row) =>
                          row.id === cost.id
                            ? { ...row, name: e.target.value }
                            : row,
                        ),
                      )
                    }
                  />
                </Field>
                <Field label="Amount">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={cost.value}
                    onChange={(e) =>
                      setCosts((rows) =>
                        rows.map((row) =>
                          row.id === cost.id
                            ? { ...row, value: e.target.value }
                            : row,
                        ),
                      )
                    }
                  />
                </Field>
              </div>
              <button
                type="button"
                className="button secondary"
                aria-label={`Remove fixed cost ${index + 1}`}
                onClick={() =>
                  setCosts((rows) => rows.filter((row) => row.id !== cost.id))
                }
              >
                <Minus size={16} aria-hidden="true" />
                Remove cost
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
              setCosts((rows) => [
                ...rows,
                { id: `cost-${nextId}`, name: "", value: "" },
              ]);
            }}
          >
            <Plus size={16} aria-hidden="true" />
            Add fixed cost
          </button>
        </div>
        <div className="form-grid">
          <Field label="Price per unit">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Field>
          <Field label="Variable cost per unit">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={variable}
              onChange={(e) => setVariable(e.target.value)}
            />
          </Field>
          <Field
            label="Planned sales volume"
            hint="Optional. Shows profit or loss at this unit count."
          >
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
            />
          </Field>
        </div>
        {result.ready && result.units !== null && (
          <div className="metrics" aria-live="polite">
            <div>
              <strong>{result.units}</strong>
              <span>Units to break even</span>
            </div>
            <div>
              <strong>{formatMoney(result.contributionCents, currency)}</strong>
              <span>Contribution per unit</span>
            </div>
            <div>
              <strong>
                {result.volumeProfitCents === null
                  ? "—"
                  : formatMoney(result.volumeProfitCents, currency)}
              </strong>
              <span>Profit at planned volume</span>
            </div>
          </div>
        )}
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter at least one fixed cost, a price, and a variable cost to see the break-even point."
        helper="Break-even units are rounded up so a partial unit still covers the fixed costs. Contribution is price minus variable cost."
        summary={summary}
        copyLabel="Copy break-even result"
        totalLabel=""
      />
    </div>
  );
}
