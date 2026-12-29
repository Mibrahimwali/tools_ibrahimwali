import { useMemo, useState } from "react";
import { GripVertical, Minus, Plus } from "lucide-react";
import {
  calcSummary,
  calculateDiscountStack,
  formatMoney,
  type DiscountLineInput,
} from "../lib/business-calc";
import type { TaxKind } from "../lib/invoice";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";
import { useRowReorder } from "./useRowReorder";

type DiscountRow = DiscountLineInput & { id: string };
let nextId = 1;

export default function DiscountStackCalculator() {
  const [currency, setCurrency] = useState("");
  const [price, setPrice] = useState("1000");
  const [discounts, setDiscounts] = useState<DiscountRow[]>([
    { id: "d-1", name: "Trade", kind: "percent", value: "20" },
  ]);
  const drag = useRowReorder(setDiscounts);
  const result = useMemo(
    () =>
      calculateDiscountStack(
        price,
        discounts.map(({ name, kind, value }) => ({ name, kind, value })),
      ),
    [price, discounts],
  );
  const summary = calcSummary(result, currency, "Price after discounts");
  const runningByKey = new Map(result.steps.map((step) => [step.key, step]));

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Price and discounts</h2>
        <div className="form-grid">
          <Field label="Original price">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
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
        {result.steps[0] && (
          <p className="invoice-running" aria-live="polite">
            After original price:{" "}
            <strong>{formatMoney(result.steps[0].runningCents, currency)}</strong>
          </p>
        )}
        <div className="invoice-taxes">
          {discounts.map((row, index) => {
            const step = runningByKey.get(`discount-${index}`);
            return (
              <fieldset
                className={`invoice-tax${drag.draggingId === row.id ? " is-dragging" : ""}${drag.dropId === row.id && drag.draggingId && drag.draggingId !== row.id ? " is-drop-target" : ""}`}
                key={row.id}
                data-row-id={row.id}
                onDragEnter={(event) => event.preventDefault()}
                onDragOver={(event) => drag.onHtmlDragOver(event, row.id)}
                onDrop={(event) => drag.onHtmlDrop(event, row.id)}
              >
                <legend>Discount {index + 1}</legend>
                <div className="invoice-tax-grid">
                  <button
                    type="button"
                    className="button secondary invoice-grip"
                    aria-label={`Hold to move discount ${index + 1}`}
                    draggable
                    onPointerDown={(event) => drag.startDrag(event, row.id)}
                    onDragStart={(event) => drag.onHtmlDragStart(event, row.id)}
                    onDragEnd={drag.endDrag}
                    onKeyDown={(event) => drag.onHandleKeyDown(event, row.id)}
                  >
                    <GripVertical size={16} aria-hidden="true" />
                  </button>
                  <label>
                    Name
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) =>
                        setDiscounts((rows) =>
                          rows.map((item) =>
                            item.id === row.id
                              ? { ...item, name: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  </label>
                  <label>
                    Type
                    <select
                      value={row.kind}
                      onChange={(e) =>
                        setDiscounts((rows) =>
                          rows.map((item) =>
                            item.id === row.id
                              ? { ...item, kind: e.target.value as TaxKind }
                              : item,
                          ),
                        )
                      }
                    >
                      <option value="percent">Percent (%)</option>
                      <option value="amount">Amount</option>
                    </select>
                  </label>
                  <label>
                    {row.kind === "percent" ? "Percent" : "Amount"}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      value={row.value}
                      onChange={(e) =>
                        setDiscounts((rows) =>
                          rows.map((item) =>
                            item.id === row.id
                              ? { ...item, value: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="button secondary invoice-remove"
                    aria-label={`Remove discount ${index + 1}`}
                    onClick={() =>
                      setDiscounts((rows) =>
                        rows.filter((item) => item.id !== row.id),
                      )
                    }
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                </div>
                {step ? (
                  <p className="invoice-running">
                    Takes off {formatMoney(Math.abs(step.addedCents), currency)}.
                    Running total:{" "}
                    <strong>{formatMoney(step.runningCents, currency)}</strong>
                  </p>
                ) : !row.value.trim() ? (
                  <p className="helper">
                    Enter {row.kind === "percent" ? "a percent" : "an amount"} to
                    apply this discount.
                  </p>
                ) : null}
              </fieldset>
            );
          })}
        </div>
        <div className="actions">
          <button
            type="button"
            className="button"
            onClick={() => {
              nextId += 1;
              setDiscounts((rows) => [
                ...rows,
                { id: `d-${nextId}`, name: "", kind: "percent", value: "" },
              ]);
            }}
          >
            <Plus size={16} aria-hidden="true" />
            Add discount
          </button>
        </div>
        {discounts.length > 1 && (
          <p className="helper">
            Hold the grip on a discount and drag it up or down. Order changes
            the total when a fixed amount sits between percents.
          </p>
        )}
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter an original price to see the amount after each discount."
        helper="Each percent discount applies to the current price after earlier discounts. A fixed amount is subtracted as entered."
        summary={summary}
        copyLabel="Copy discounted price"
      />
    </div>
  );
}
