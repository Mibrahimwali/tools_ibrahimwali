import { useMemo, useState } from "react";
import { GripVertical, Minus, Plus } from "lucide-react";
import {
  calcSummary,
  calculateQuote,
  formatMoney,
  type QuoteLineInput,
  type QuoteTaxInput,
} from "../lib/business-calc";
import type { TaxBase, TaxKind } from "../lib/invoice";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";
import { useRowReorder } from "./useRowReorder";

type LineRow = QuoteLineInput & { id: string };
type TaxRow = QuoteTaxInput & { id: string };

let nextId = 1;
function nid(prefix: string) {
  nextId += 1;
  return `${prefix}-${nextId}`;
}

export default function QuoteCalculator() {
  const [currency, setCurrency] = useState("");
  const [lines, setLines] = useState<LineRow[]>([
    {
      id: "line-1",
      name: "Consulting",
      qty: "2",
      price: "500",
      discountKind: "none",
      discountValue: "",
    },
  ]);
  const [taxes, setTaxes] = useState<TaxRow[]>([
    { id: "tax-1", name: "VAT", kind: "percent", value: "15", base: "fee" },
  ]);
  const lineDrag = useRowReorder(setLines);
  const taxDrag = useRowReorder(setTaxes);
  const result = useMemo(
    () =>
      calculateQuote(
        lines.map(({ name, qty, price, discountKind, discountValue }) => ({
          name,
          qty,
          price,
          discountKind,
          discountValue,
        })),
        taxes.map(({ name, kind, value, base }) => ({
          name,
          kind,
          value,
          base,
        })),
      ),
    [lines, taxes],
  );
  const summary = calcSummary(result, currency, "Quote total");
  const runningByKey = new Map(result.steps.map((step) => [step.key, step]));

  function updateLine(id: string, patch: Partial<LineRow>) {
    setLines((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }
  function updateTax(id: string, patch: Partial<TaxRow>) {
    setTaxes((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Quote lines</h2>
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
          {lines.map((line, index) => {
            const step = runningByKey.get(`line-${index}`);
            return (
              <fieldset
                className={`invoice-tax${lineDrag.draggingId === line.id ? " is-dragging" : ""}${lineDrag.dropId === line.id && lineDrag.draggingId && lineDrag.draggingId !== line.id ? " is-drop-target" : ""}`}
                key={line.id}
                data-row-id={line.id}
                onDragEnter={(event) => event.preventDefault()}
                onDragOver={(event) => lineDrag.onHtmlDragOver(event, line.id)}
                onDrop={(event) => lineDrag.onHtmlDrop(event, line.id)}
              >
                <legend>Item {index + 1}</legend>
                <div className="quote-line-grid">
                  <button
                    type="button"
                    className="button secondary invoice-grip"
                    aria-label={`Hold to move item ${index + 1}`}
                    draggable
                    onPointerDown={(event) => lineDrag.startDrag(event, line.id)}
                    onDragStart={(event) =>
                      lineDrag.onHtmlDragStart(event, line.id)
                    }
                    onDragEnd={lineDrag.endDrag}
                    onKeyDown={(event) =>
                      lineDrag.onHandleKeyDown(event, line.id)
                    }
                  >
                    <GripVertical size={16} aria-hidden="true" />
                  </button>
                  <label>
                    Item name
                    <input
                      type="text"
                      value={line.name}
                      onChange={(e) =>
                        updateLine(line.id, { name: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Quantity
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      value={line.qty}
                      onChange={(e) =>
                        updateLine(line.id, { qty: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Unit price
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      value={line.price}
                      onChange={(e) =>
                        updateLine(line.id, { price: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Discount type
                    <select
                      value={line.discountKind}
                      onChange={(e) =>
                        updateLine(line.id, {
                          discountKind: e.target.value as LineRow["discountKind"],
                        })
                      }
                    >
                      <option value="none">None</option>
                      <option value="percent">Percent (%)</option>
                      <option value="amount">Amount</option>
                    </select>
                  </label>
                  <label>
                    Discount
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      value={line.discountValue}
                      disabled={line.discountKind === "none"}
                      onChange={(e) =>
                        updateLine(line.id, { discountValue: e.target.value })
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="button secondary invoice-remove"
                    aria-label={`Remove item ${index + 1}`}
                    onClick={() =>
                      setLines((rows) => rows.filter((row) => row.id !== line.id))
                    }
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                </div>
                {step ? (
                  <p className="invoice-running">
                    Line total {formatMoney(step.addedCents, currency)}. Running
                    total:{" "}
                    <strong>{formatMoney(step.runningCents, currency)}</strong>
                  </p>
                ) : (
                  <p className="helper">
                    Enter a quantity and unit price to add this item.
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>
        <div className="actions">
          <button
            type="button"
            className="button"
            onClick={() =>
              setLines((rows) => [
                ...rows,
                {
                  id: nid("line"),
                  name: "",
                  qty: "",
                  price: "",
                  discountKind: "none",
                  discountValue: "",
                },
              ])
            }
          >
            <Plus size={16} aria-hidden="true" />
            Add item
          </button>
        </div>

        <h2>Taxes and charges</h2>
        <div className="invoice-taxes">
          {taxes.map((tax, index) => {
            const step = runningByKey.get(`tax-${index}`);
            return (
              <fieldset
                className={`invoice-tax${taxDrag.draggingId === tax.id ? " is-dragging" : ""}${taxDrag.dropId === tax.id && taxDrag.draggingId && taxDrag.draggingId !== tax.id ? " is-drop-target" : ""}`}
                key={tax.id}
                data-row-id={tax.id}
                onDragEnter={(event) => event.preventDefault()}
                onDragOver={(event) => taxDrag.onHtmlDragOver(event, tax.id)}
                onDrop={(event) => taxDrag.onHtmlDrop(event, tax.id)}
              >
                <legend>Tax {index + 1}</legend>
                <div className="invoice-tax-grid">
                  <button
                    type="button"
                    className="button secondary invoice-grip"
                    aria-label={`Hold to move tax ${index + 1}`}
                    draggable
                    onPointerDown={(event) => taxDrag.startDrag(event, tax.id)}
                    onDragStart={(event) =>
                      taxDrag.onHtmlDragStart(event, tax.id)
                    }
                    onDragEnd={taxDrag.endDrag}
                    onKeyDown={(event) => taxDrag.onHandleKeyDown(event, tax.id)}
                  >
                    <GripVertical size={16} aria-hidden="true" />
                  </button>
                  <label>
                    Name
                    <input
                      type="text"
                      value={tax.name}
                      onChange={(e) =>
                        updateTax(tax.id, { name: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Type
                    <select
                      value={tax.kind}
                      onChange={(e) =>
                        updateTax(tax.id, { kind: e.target.value as TaxKind })
                      }
                    >
                      <option value="percent">Percent (%)</option>
                      <option value="amount">Amount</option>
                    </select>
                  </label>
                  <label>
                    {tax.kind === "percent" ? "Percent" : "Amount"}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      value={tax.value}
                      onChange={(e) =>
                        updateTax(tax.id, { value: e.target.value })
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="button secondary invoice-remove"
                    aria-label={`Remove tax ${index + 1}`}
                    onClick={() =>
                      setTaxes((rows) => rows.filter((row) => row.id !== tax.id))
                    }
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                </div>
                {tax.kind === "percent" && (
                  <label className="invoice-base">
                    Charge on
                    <select
                      value={tax.base}
                      onChange={(e) =>
                        updateTax(tax.id, { base: e.target.value as TaxBase })
                      }
                    >
                      <option value="fee">Quote subtotal</option>
                      <option value="running">Current total (taxed amount)</option>
                    </select>
                  </label>
                )}
                {step ? (
                  <p className="invoice-running">
                    Adds {formatMoney(step.addedCents, currency)}. Running total:{" "}
                    <strong>{formatMoney(step.runningCents, currency)}</strong>
                  </p>
                ) : !tax.value.trim() ? (
                  <p className="helper">
                    Enter {tax.kind === "percent" ? "a percent" : "an amount"} to
                    add this tax.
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
            onClick={() =>
              setTaxes((rows) => [
                ...rows,
                {
                  id: nid("tax"),
                  name: "",
                  kind: "percent",
                  value: "",
                  base: "fee",
                },
              ])
            }
          >
            <Plus size={16} aria-hidden="true" />
            Add tax
          </button>
        </div>
        {lines.length > 1 && (
          <p className="helper">
            Hold the grip on an item or tax and drag it up or down to change the
            order.
          </p>
        )}
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter a quantity and unit price to see the quote after every line."
        helper="Each item is quantity times unit price, minus its own discount. Taxes can charge the quote subtotal or the current taxed total."
        summary={summary}
        copyLabel="Copy quote total"
      />
    </div>
  );
}
