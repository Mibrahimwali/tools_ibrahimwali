import { describe, expect, it } from "vitest";
import {
  calculateBreakEven,
  calculateDiscountStack,
  calculateFreelanceRate,
  calculateMargin,
  calculatePaymentSchedule,
  calculateQuote,
} from "./business-calc";

describe("business calculators", () => {
  it("builds a quote from quantity, discount, and tax", () => {
    const result = calculateQuote(
      [
        {
          name: "Consulting",
          qty: "2",
          price: "500",
          discountKind: "none",
          discountValue: "",
        },
        {
          name: "Setup",
          qty: "1",
          price: "100",
          discountKind: "percent",
          discountValue: "10",
        },
      ],
      [{ name: "VAT", kind: "percent", value: "15", base: "fee" }],
    );
    expect(result.ready).toBe(true);
    expect(result.steps.map((step) => step.runningCents)).toEqual([
      100000, 109000, 125350,
    ]);
    expect(result.totalCents).toBe(125350);
  });

  it("shows markup, margin, and a later discount", () => {
    const marked = calculateMargin({
      cost: "80",
      mode: "markup",
      markupKind: "percent",
      markupValue: "25",
      targetMargin: "",
      discountKind: "none",
      discountValue: "",
    });
    expect(marked.totalCents).toBe(10000);
    expect(marked.profitCents).toBe(2000);
    expect(marked.markupPercent).toBe(25);
    expect(marked.marginPercent).toBe(20);

    const discounted = calculateMargin({
      cost: "80",
      mode: "markup",
      markupKind: "percent",
      markupValue: "25",
      targetMargin: "",
      discountKind: "percent",
      discountValue: "10",
    });
    expect(discounted.totalCents).toBe(9000);

    const targeted = calculateMargin({
      cost: "80",
      mode: "target-margin",
      markupKind: "percent",
      markupValue: "",
      targetMargin: "20",
      discountKind: "none",
      discountValue: "",
    });
    expect(targeted.totalCents).toBe(10000);
  });

  it("finds break-even units after fixed costs", () => {
    const result = calculateBreakEven({
      costs: [
        { name: "Rent", value: "800" },
        { name: "Software", value: "200" },
      ],
      price: "50",
      variable: "30",
      volume: "80",
    });
    expect(result.units).toBe(50);
    expect(result.totalCents).toBe(250000);
    expect(result.volumeProfitCents).toBe(60000);
  });

  it("turns income, overhead, and a tax buffer into day and hour rates", () => {
    const result = calculateFreelanceRate({
      income: "60000",
      overheads: [{ name: "Tools", value: "10000" }],
      taxBuffer: "20",
      days: "200",
      hours: "8",
    });
    expect(result.dayRateCents).toBe(43750);
    expect(result.hourlyRateCents).toBe(5469);
    expect(result.totalCents).toBe(5469);
  });

  it("applies stacked discounts in order", () => {
    const first = calculateDiscountStack("1000", [
      { name: "Trade", kind: "percent", value: "20" },
      { name: "Coupon", kind: "amount", value: "50" },
    ]);
    expect(first.totalCents).toBe(75000);
    const swapped = calculateDiscountStack("1000", [
      { name: "Coupon", kind: "amount", value: "50" },
      { name: "Trade", kind: "percent", value: "20" },
    ]);
    expect(swapped.totalCents).toBe(76000);
  });

  it("splits the remaining balance into installments", () => {
    const result = calculatePaymentSchedule({
      total: "1200",
      depositKind: "amount",
      depositValue: "200",
      installments: "4",
      feePercent: "10",
    });
    expect(result.steps.find((step) => step.key === "deposit")?.runningCents).toBe(
      100000,
    );
    expect(result.steps.find((step) => step.key === "fee")?.runningCents).toBe(
      110000,
    );
    expect(result.steps.filter((step) => step.key.startsWith("pay-"))).toHaveLength(
      4,
    );
    expect(result.installmentCents).toBe(27500);
    expect(result.totalCents).toBe(27500);
  });

  it("keeps a quote total while a new item is still incomplete", () => {
    const result = calculateQuote(
      [
        {
          name: "Consulting",
          qty: "2",
          price: "500",
          discountKind: "none",
          discountValue: "",
        },
        {
          name: "Item 2",
          qty: "1",
          price: "",
          discountKind: "none",
          discountValue: "",
        },
      ],
      [{ name: "VAT", kind: "percent", value: "15", base: "fee" }],
    );
    expect(result.ready).toBe(true);
    expect(result.totalCents).toBe(115000);
  });

  it("rejects impossible business inputs", () => {
    expect(
      calculateQuote(
        [
          {
            name: "Item",
            qty: "1",
            price: "10",
            discountKind: "amount",
            discountValue: "12",
          },
        ],
        [],
      ).error,
    ).toMatch(/discount/i);
    expect(
      calculateMargin({
        cost: "80",
        mode: "target-margin",
        markupKind: "percent",
        markupValue: "",
        targetMargin: "100",
        discountKind: "none",
        discountValue: "",
      }).ready,
    ).toBe(false);
    expect(
      calculateBreakEven({
        costs: [{ name: "Rent", value: "100" }],
        price: "10",
        variable: "10",
        volume: "",
      }).error,
    ).toMatch(/higher than variable/i);
  });
});
