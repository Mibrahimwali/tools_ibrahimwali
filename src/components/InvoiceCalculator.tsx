import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { GripVertical, Minus, Plus } from "lucide-react";
import {
  calculateInvoice,
  formatMoney,
  invoiceSummary,
  moveTaxRow,
  type TaxBase,
  type TaxKind,
} from "../lib/invoice";
import { CopyButton, ErrorMessage, Field } from "./WorkspaceUi";

type TaxRow = {
  id: string;
  name: string;
  kind: TaxKind;
  value: string;
  base: TaxBase;
};

let nextTaxId = 1;
function createTaxRow(): TaxRow {
  nextTaxId += 1;
  return {
    id: `tax-${nextTaxId}`,
    name: "",
    kind: "percent",
    value: "",
    base: "fee",
  };
}

export default function InvoiceCalculator() {
  const [fee, setFee] = useState("1000");
  const [currency, setCurrency] = useState("");
  const [taxes, setTaxes] = useState<TaxRow[]>([
    { id: "tax-1", name: "VAT", kind: "percent", value: "15", base: "fee" },
  ]);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropId, setDropId] = useState<string | null>(null);
  const dragId = useRef<string | null>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const dragActive = useRef(false);
  const moveTaxRef = useRef<(fromId: string, toId: string) => void>(() => {});

  const result = useMemo(
    () =>
      calculateInvoice(
        fee,
        taxes.map(({ name, kind, value, base }) => ({
          name,
          kind,
          value,
          base,
        })),
      ),
    [fee, taxes],
  );
  const summary = invoiceSummary(result, currency);
  const runningByKey = new Map(result.steps.map((step) => [step.key, step]));

  function updateTax(id: string, patch: Partial<TaxRow>) {
    setTaxes((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  function moveTax(fromId: string, toId: string) {
    if (fromId === toId) return;
    setTaxes((rows) => {
      const from = rows.findIndex((row) => row.id === fromId);
      const to = rows.findIndex((row) => row.id === toId);
      return moveTaxRow(rows, from, to);
    });
  }
  moveTaxRef.current = moveTax;

  function moveTaxBy(id: string, delta: number) {
    setTaxes((rows) => {
      const from = rows.findIndex((row) => row.id === id);
      return moveTaxRow(rows, from, from + delta);
    });
  }

  function taxIdFromPoint(x: number, y: number) {
    const node = document.elementFromPoint(x, y);
    return node?.closest<HTMLElement>("[data-tax-id]")?.dataset.taxId ?? null;
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, id: string) {
    if (event.button !== 0) return;
    dragId.current = id;
    dragStart.current = { x: event.clientX, y: event.clientY };
    dragActive.current = false;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic or already-released pointers still drag through window listeners.
    }
  }

  function endDrag() {
    dragId.current = null;
    dragStart.current = null;
    dragActive.current = false;
    setDraggingId(null);
    setDropId(null);
  }

  useEffect(() => {
    function onPointerMove(event: globalThis.PointerEvent) {
      if (!dragId.current || !dragStart.current) return;
      const dx = event.clientX - dragStart.current.x;
      const dy = event.clientY - dragStart.current.y;
      if (!dragActive.current && dx * dx + dy * dy < 36) return;
      dragActive.current = true;
      setDraggingId(dragId.current);
      if (event.clientY < 56) window.scrollBy(0, -18);
      else if (event.clientY > window.innerHeight - 56) window.scrollBy(0, 18);
      const targetId = taxIdFromPoint(event.clientX, event.clientY);
      setDropId(targetId);
      if (targetId) moveTaxRef.current(dragId.current, targetId);
    }
    function onPointerUp(event: globalThis.PointerEvent) {
      if (!dragId.current) return;
      if (dragActive.current) {
        const targetId = taxIdFromPoint(event.clientX, event.clientY);
        if (targetId) moveTaxRef.current(dragId.current, targetId);
      }
      endDrag();
    }
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  function onHtmlDragStart(event: DragEvent<HTMLButtonElement>, id: string) {
    dragId.current = id;
    dragActive.current = true;
    setDraggingId(id);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  }

  function onHtmlDragOver(event: DragEvent<HTMLFieldSetElement>, id: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDropId(id);
    if (dragId.current) moveTax(dragId.current, id);
  }

  function onHtmlDrop(event: DragEvent<HTMLFieldSetElement>, id: string) {
    event.preventDefault();
    const fromId = event.dataTransfer.getData("text/plain") || dragId.current;
    if (fromId) moveTax(fromId, id);
    endDrag();
  }

  function onHandleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveTaxBy(id, -1);
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveTaxBy(id, 1);
    }
  }

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Invoice lines</h2>
        <div className="form-grid">
          <Field
            label="Service fee"
            hint="The taxable amount before taxes or extra charges."
          >
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
            />
          </Field>
          <Field
            label="Currency label"
            hint="Optional. Shown beside every amount."
          >
            <input
              type="text"
              maxLength={8}
              value={currency}
              placeholder="USD"
              onChange={(e) => setCurrency(e.target.value)}
            />
          </Field>
        </div>
        {runningByKey.get("fee") && (
          <p className="invoice-running" aria-live="polite">
            After service fee:{" "}
            <strong>
              {formatMoney(runningByKey.get("fee")!.runningCents, currency)}
            </strong>
          </p>
        )}

        <div className="invoice-taxes">
          {taxes.map((tax, index) => {
            const step = runningByKey.get(`tax-${index}`);
            return (
              <fieldset
                className={`invoice-tax${draggingId === tax.id ? " is-dragging" : ""}${dropId === tax.id && draggingId && draggingId !== tax.id ? " is-drop-target" : ""}`}
                key={tax.id}
                data-tax-id={tax.id}
                onDragEnter={(event) => event.preventDefault()}
                onDragOver={(event) => onHtmlDragOver(event, tax.id)}
                onDrop={(event) => onHtmlDrop(event, tax.id)}
              >
                <legend>Tax {index + 1}</legend>
                <div className="invoice-tax-grid">
                  <button
                    type="button"
                    className="button secondary invoice-grip"
                    aria-label={`Hold to move tax ${index + 1}`}
                    draggable
                    onPointerDown={(event) => startDrag(event, tax.id)}
                    onDragStart={(event) => onHtmlDragStart(event, tax.id)}
                    onDragOver={(event) => {
                      event.preventDefault();
                      event.dataTransfer.dropEffect = "move";
                      if (dragId.current) moveTax(dragId.current, tax.id);
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      const fromId =
                        event.dataTransfer.getData("text/plain") || dragId.current;
                      if (fromId) moveTax(fromId, tax.id);
                      endDrag();
                    }}
                    onDragEnd={endDrag}
                    onKeyDown={(event) => onHandleKeyDown(event, tax.id)}
                  >
                    <GripVertical size={16} aria-hidden="true" />
                  </button>
                  <label>
                    Name
                    <input
                      type="text"
                      value={tax.name}
                      placeholder="VAT, GST, fee…"
                      onChange={(e) => updateTax(tax.id, { name: e.target.value })}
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
                      <option value="fee">Service fee</option>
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
                    add this line to the total.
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
            onClick={() => setTaxes((rows) => [...rows, createTaxRow()])}
          >
            <Plus size={16} aria-hidden="true" />
            Add tax
          </button>
        </div>
        {taxes.length > 1 && (
          <p className="helper">
            Hold the grip on a tax line and drag it up or down to change the
            order.
          </p>
        )}
        <ErrorMessage message={result.error} />
      </div>

      <div className="editor-panel">
        <h2>Running total</h2>
        {result.ready ? (
          <>
            <ol className="invoice-steps" aria-live="polite">
              {result.steps.map((step, index) => (
                <li key={step.key}>
                  <div>
                    <strong>{step.label}</strong>
                    <span>{step.detail}</span>
                  </div>
                  <div className="invoice-step-amounts">
                    <span>
                      {index === 0 ? "" : "+"}
                      {formatMoney(
                        index === 0 ? step.runningCents : step.addedCents,
                        currency,
                      )}
                    </span>
                    <strong>
                      {formatMoney(step.runningCents, currency)}
                    </strong>
                  </div>
                </li>
              ))}
            </ol>
            <p className="big-result" aria-live="polite">
              {formatMoney(result.totalCents, currency)}
            </p>
            <p className="helper">
              Each percent line can charge the service fee or the current taxed
              total. Every step shows the amount added and the running total.
            </p>
            <CopyButton text={summary} label="Copy invoice total" />
          </>
        ) : (
          <p className="helper">
            Enter a service fee to see the amount after every tax or charge.
          </p>
        )}
      </div>
    </div>
  );
}
