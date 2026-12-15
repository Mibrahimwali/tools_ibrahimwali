import { useState } from "react";
import { countryForTool, incomeSlug } from "../../data/countries";
import { calculateIncome, calculateSales, money } from "../../lib/tax";
import { Field, CopyButton } from "../WorkspaceUi";
export default function TaxCalculator({ slug }: { slug: string }) {
  const c = countryForTool(slug)!;
  const income = slug === incomeSlug(c);
  const [amount, setAmount] = useState(""),
    [rate, setRate] = useState(String(c.salesRates[0].rate)),
    [preset, setPreset] = useState("0"),
    [inclusive, setInclusive] = useState(false),
    [monthly, setMonthly] = useState(false),
    [inputPeriod, setInputPeriod] = useState("annual");
  const annualAmount = Number(amount) * (inputPeriod === "monthly" ? 12 : 1);
  const inputBasis =
    inputPeriod === "monthly" ? c.basis.replace(/^Annual/, "Monthly") : c.basis;
  let error = "",
    result: ReturnType<typeof calculateIncome> | undefined,
    sale: ReturnType<typeof calculateSales> | undefined;
  if (amount.trim())
    try {
      if (income) result = calculateIncome(c, annualAmount);
      else sale = calculateSales(Number(amount), Number(rate), inclusive);
    } catch (e) {
      error = (e as Error).message;
    }
  if (!income && rate.trim() === "") {
    sale = undefined;
    error = amount ? "Enter a tax rate." : "";
  }
  const divisor = monthly ? 12 : 1;
  const summary = result
    ? `${c.name} — ${c.year}\n${c.profile}\nEntered ${inputPeriod} amount: ${money(Number(amount), c)}\nAnnual calculation basis: ${money(annualAmount, c)}\nModeled annual tax: ${money(result.tax, c)}\nEffective rate: ${result.effective.toFixed(2)}%\nNot a take-home-pay calculation.\n${c.excluded}`
    : sale
      ? `${c.name} ${c.salesName}\nRate: ${rate}%\nNet: ${money(sale.net, c)}\nTax: ${money(sale.tax, c)}\nTotal: ${money(sale.gross, c)}\n${c.salesNote}`
      : "";
  return (
    <div className="tax-calculator">
      <div className="tax-inputs">
        <span className="eyebrow">
          {income ? "Your estimate" : "Your price breakdown"}
        </span>
        <h2>
          {income ? "Make the numbers clear." : "Add tax. Or work backwards."}
        </h2>
        <p className="helper">
          {income ? c.profile : c.salesName} · {c.currency}
        </p>
        {income && (
          <Field
            label="Income / salary frequency"
            hint="Choose the period for the amount you enter. Tax is calculated using annual brackets."
          >
            <select
              value={inputPeriod}
              onChange={(e) => setInputPeriod(e.target.value)}
            >
              <option value="annual">Annual salary / income</option>
              <option value="monthly">Monthly salary / income</option>
            </select>
          </Field>
        )}
        <Field
          label={
            income
              ? inputBasis
              : `${inclusive ? "Tax-inclusive" : "Tax-exclusive"} price (${c.currency})`
          }
          hint={
            income
              ? `${inputPeriod === "monthly" ? "Monthly amount × 12 gives the annual calculation basis. This assumes the same amount for all 12 months." : "Enter the full annual amount."} Eligible deductions must already be reflected in taxable income; this does not convert gross salary to taxable income.`
              : "One amount at one tax rate. For mixed-rate invoices, calculate each group separately."
          }
        >
          <input
            inputMode="decimal"
            type="number"
            min="0"
            max={
              income
                ? (c.maxIncome || 1e12) / (inputPeriod === "monthly" ? 12 : 1)
                : 1e12
            }
            step="any"
            placeholder={income ? `Enter ${inputPeriod} amount` : "Enter price"}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
        {income && inputPeriod === "monthly" && result && (
          <p className="helper">
            Annual calculation basis: <strong>{money(annualAmount, c)}</strong>{" "}
            ({money(Number(amount), c)} × 12).
          </p>
        )}
        {!income && (
          <>
            <Field label="Rate preset">
              <select
                value={preset}
                onChange={(e) => {
                  setPreset(e.target.value);
                  if (e.target.value !== "custom")
                    setRate(String(c.salesRates[Number(e.target.value)].rate));
                }}
              >
                {c.salesRates.map((r, i) => (
                  <option key={i} value={i}>
                    {r.label} ({r.rate}%)
                  </option>
                ))}
                <option value="custom">Custom verified rate</option>
              </select>
            </Field>
            {preset === "custom" && (
              <Field label="Custom tax rate (%)">
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="100"
                  step="any"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </Field>
            )}
            <Field label="Price basis">
              <select
                value={inclusive ? "inclusive" : "exclusive"}
                onChange={(e) => setInclusive(e.target.value === "inclusive")}
              >
                <option value="exclusive">Price excludes tax — add tax</option>
                <option value="inclusive">
                  Price includes tax — remove tax
                </option>
              </select>
            </Field>
          </>
        )}
        {income && (
          <Field label="Display results">
            <select
              value={monthly ? "monthly" : "annual"}
              onChange={(e) => setMonthly(e.target.value === "monthly")}
            >
              <option value="annual">Annual estimate</option>
              <option value="monthly">Monthly average (annual ÷ 12)</option>
            </select>
          </Field>
        )}
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <p className="helper">
          Private by default. Your numbers stay in this browser and are not
          saved.
        </p>
      </div>
      <div className="tax-output" aria-label="Calculation result">
        <span className="eyebrow">
          {income
            ? `${monthly ? "Monthly average" : "Annual"} · ${c.year}`
            : "Net / tax / total"}
        </span>
        {result ? (
          <>
            <p className="tax-big">{money(result.tax / divisor, c)}</p>
            <p>
              Modeled{" "}
              {c.slug === "netherlands"
                ? "Box 1 tax + national insurance"
                : "income tax"}
              {c.slug === "spain" ? " — state component only" : ""}
            </p>
            <div className="tax-result-grid">
              <div>
                <span>Effective rate on input</span>
                <strong>{result.effective.toFixed(2)}%</strong>
              </div>
              <div>
                <span>Income less modeled tax</span>
                <strong>{money(result.remaining / divisor, c)}</strong>
              </div>
            </div>
            <p className="helper">
              This is not take-home pay.{" "}
              {monthly
                ? "Monthly values are annual amounts divided by twelve. "
                : ""}
              {c.excluded}
            </p>
            <details open>
              <summary>See the calculation</summary>
              <div className="tax-table-wrap">
                <table>
                  <caption>Annual calculation in {c.currency}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Band / adjustment</th>
                      <th scope="col">Rate</th>
                      <th scope="col">Tax</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.lines.map((l, i) => (
                      <tr key={i}>
                        <th scope="row">{l.label}</th>
                        <td>{l.rate !== undefined ? `${l.rate}%` : "—"}</td>
                        <td>{money(l.amount, c)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </>
        ) : sale ? (
          <>
            <p className="tax-big">{money(sale.gross, c)}</p>
            <p>Total including {rate}% tax</p>
            <div className="tax-result-grid">
              <div>
                <span>Price before tax</span>
                <strong>{money(sale.net, c)}</strong>
              </div>
              <div>
                <span>Tax amount</span>
                <strong>{money(sale.tax, c)}</strong>
              </div>
            </div>
            <p className="tax-formula">
              {inclusive
                ? `Net = ${amount} ÷ (1 + ${rate}/100)`
                : `Tax = ${amount} × ${rate}/100`}
            </p>
            <p className="helper">
              Values are calculated before display rounding. Your required
              invoice-rounding method may differ.
            </p>
          </>
        ) : (
          <div className="tax-empty">
            <span aria-hidden>↗</span>
            <h3>Your breakdown, without the guesswork.</h3>
            <p>
              Enter{" "}
              {income
                ? `${inputPeriod} income on the stated taxable basis`
                : "a price"}{" "}
              to see a clear estimate here.
            </p>
          </div>
        )}
        {summary && (
          <CopyButton text={summary} label="Copy breakdown & assumptions" />
        )}
      </div>
    </div>
  );
}
