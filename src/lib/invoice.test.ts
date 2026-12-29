import { describe, expect, it } from "vitest";
import {
  calculateInvoice,
  formatMoney,
  invoiceSummary,
  moveTaxRow,
} from "./invoice";

describe("invoice calculator", () => {
  it("shows the service fee, each tax, and the running total", () => {
    const result = calculateInvoice("1000", [
      { name: "VAT", kind: "percent", value: "15" },
      { name: "Delivery", kind: "amount", value: "25" },
    ]);
    expect(result.ready).toBe(true);
    expect(result.steps.map((s) => s.runningCents)).toEqual([
      100000, 115000, 117500,
    ]);
    expect(result.totalCents).toBe(117500);
    expect(invoiceSummary(result)).toContain("VAT (15% of service fee): +150.00 → 1,150.00");
  });

  it("applies every percent tax to the service fee, not to earlier taxes", () => {
    const result = calculateInvoice("200", [
      { name: "", kind: "percent", value: "10" },
      { name: "", kind: "percent", value: "5" },
    ]);
    expect(result.steps[1].addedCents).toBe(2000);
    expect(result.steps[2].addedCents).toBe(1000);
    expect(result.totalCents).toBe(23000);
  });

  it("can charge a percent on the already taxed running total", () => {
    const result = calculateInvoice("1000", [
      { name: "VAT", kind: "percent", value: "15", base: "fee" },
      { name: "Surcharge", kind: "percent", value: "10", base: "running" },
    ]);
    expect(result.steps[1].addedCents).toBe(15000);
    expect(result.steps[1].runningCents).toBe(115000);
    expect(result.steps[2].addedCents).toBe(11500);
    expect(result.steps[2].detail).toBe("10% of current total");
    expect(result.totalCents).toBe(126500);
  });

  it("rounds each money line to cents and skips blank tax rows", () => {
    const result = calculateInvoice("10.01", [
      { name: "VAT", kind: "percent", value: "15" },
      { name: "", kind: "amount", value: "" },
    ]);
    expect(result.steps).toHaveLength(2);
    expect(result.steps[1].addedCents).toBe(150);
    expect(formatMoney(result.totalCents)).toBe("11.51");
  });

  it("moves a tax line up or down without changing the other rows", () => {
    expect(moveTaxRow(["VAT", "Surcharge", "Fee"], 1, 0)).toEqual([
      "Surcharge",
      "VAT",
      "Fee",
    ]);
    expect(moveTaxRow(["VAT", "Surcharge", "Fee"], 0, 2)).toEqual([
      "Surcharge",
      "Fee",
      "VAT",
    ]);
  });

  it("rejects negative or non-numeric input", () => {
    expect(calculateInvoice("-1", []).error).toMatch(/service fee/i);
    expect(
      calculateInvoice("100", [{ name: "VAT", kind: "percent", value: "nope" }])
        .ready,
    ).toBe(false);
  });
});
