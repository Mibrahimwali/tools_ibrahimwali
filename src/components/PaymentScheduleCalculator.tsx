import { useMemo, useState } from "react";
import { calcSummary, calculatePaymentSchedule } from "../lib/business-calc";
import type { TaxKind } from "../lib/invoice";
import { CalcResults } from "./CalcResults";
import { ErrorMessage, Field } from "./WorkspaceUi";

export default function PaymentScheduleCalculator() {
  const [currency, setCurrency] = useState("");
  const [total, setTotal] = useState("1200");
  const [depositKind, setDepositKind] = useState<TaxKind>("amount");
  const [depositValue, setDepositValue] = useState("200");
  const [installments, setInstallments] = useState("4");
  const [feePercent, setFeePercent] = useState("");
  const result = useMemo(
    () =>
      calculatePaymentSchedule({
        total,
        depositKind,
        depositValue,
        installments,
        feePercent,
      }),
    [total, depositKind, depositValue, installments, feePercent],
  );
  const summary = calcSummary(result, currency, "Each installment");

  return (
    <div className="tool-workspace invoice-workspace">
      <div className="editor-panel">
        <h2>Payment plan</h2>
        <div className="form-grid">
          <Field label="Invoice total">
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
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
          <Field label="Deposit type">
            <select
              value={depositKind}
              onChange={(e) => setDepositKind(e.target.value as TaxKind)}
            >
              <option value="amount">Amount</option>
              <option value="percent">Percent (%)</option>
            </select>
          </Field>
          <Field label={depositKind === "percent" ? "Deposit percent" : "Deposit amount"}>
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={depositValue}
              onChange={(e) => setDepositValue(e.target.value)}
            />
          </Field>
          <Field label="Number of installments">
            <input
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={installments}
              onChange={(e) => setInstallments(e.target.value)}
            />
          </Field>
          <Field
            label="Fee percent"
            hint="Optional. Charged on the balance after the deposit."
          >
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={feePercent}
              onChange={(e) => setFeePercent(e.target.value)}
            />
          </Field>
        </div>
        <ErrorMessage message={result.error} />
      </div>
      <CalcResults
        result={result}
        currency={currency}
        empty="Enter an invoice total and the number of installments to see each payment."
        helper="The deposit comes off first. Any fee is added to the remaining balance, then that balance is split. Leftover cents go on the earliest payments. The running balance after the last payment is zero."
        summary={summary}
        copyLabel="Copy payment schedule"
        totalLabel="Each installment"
      />
    </div>
  );
}
