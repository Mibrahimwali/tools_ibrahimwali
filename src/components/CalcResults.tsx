import { formatMoney, type CalcResult, type CalcStep } from "../lib/business-calc";

function formatStepAmount(
  value: number,
  currency: string,
  kind: CalcStep["kind"] = "money",
) {
  return kind === "count" ? String(value) : formatMoney(value, currency);
}
import { CopyButton } from "./WorkspaceUi";

export function CalcResults({
  result,
  currency,
  empty,
  helper,
  summary,
  copyLabel,
  totalLabel,
}: {
  result: CalcResult;
  currency: string;
  empty: string;
  helper: string;
  summary: string;
  copyLabel: string;
  totalLabel?: string;
}) {
  return (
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
                    {index === 0
                      ? ""
                      : step.addedCents < 0
                        ? "−"
                        : "+"}
                    {formatStepAmount(
                      index === 0
                        ? step.runningCents
                        : Math.abs(step.addedCents),
                      currency,
                      step.kind,
                    )}
                  </span>
                  <strong>
                    {formatStepAmount(step.runningCents, currency, step.kind)}
                  </strong>
                </div>
              </li>
            ))}
          </ol>
          <p className="big-result" aria-live="polite">
            {totalLabel ? `${totalLabel} ` : ""}
            {formatMoney(result.totalCents, currency)}
          </p>
          <p className="helper">{helper}</p>
          <CopyButton text={summary} label={copyLabel} />
        </>
      ) : (
        <p className="helper">{empty}</p>
      )}
    </div>
  );
}
