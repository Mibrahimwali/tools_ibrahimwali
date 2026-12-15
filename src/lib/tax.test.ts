import { describe, it, expect } from "vitest";
import { COUNTRIES, incomeSlug, salesSlug } from "../data/countries";
import { BUSINESS, businessSections } from "../data/business";
import { LEGAL_RESOURCES } from "../data/legal-resources";
import { TOOLS } from "../data/tools";
import { GUIDES } from "../data/guides";
import { PAGES } from "../data/pages";
import { calculateIncome, calculateSales, germanTax } from "./tax";
const fixtures: [string, number, number][] = [
  ["united-states", 50000, 5752],
  ["united-kingdom", 50000, 12460],
  ["canada", 100000, 16696.005],
  ["australia", 50000, 5520],
  ["germany", 10000, 0],
  ["france", 30000, 2103.99],
  ["india", 1250000, 52000],
  ["pakistan", 7000000, 1424000],
  ["united-arab-emirates", 100000, 0],
  ["saudi-arabia", 100000, 0],
  ["singapore", 100000, 5650],
  ["japan", 7000000, 994454],
  ["new-zealand", 53500, 8270.5],
  ["ireland", 50000, 11200],
  ["south-africa", 245100, 26298],
  ["netherlands", 38883, 13900.6725],
  ["spain", 20200, 2112.75],
  ["italy", 50000, 13700],
  ["malaysia", 100000, 9400],
  ["china", 144000, 11880],
];
describe("Country income-tax schedules", () => {
  it.each(fixtures)(
    "%s: known schedule calculation at %d",
    (slug, input, expected) => {
      const c = COUNTRIES.find((c) => c.slug === slug)!;
      expect(calculateIncome(c, input).tax).toBeCloseTo(expected, 4);
    },
  );
  it("handles India rebate, marginal relief and cess separately", () => {
    const c = COUNTRIES.find((c) => c.slug === "india")!;
    expect(calculateIncome(c, 1200000).tax).toBe(0);
    expect(calculateIncome(c, 1200001).tax).toBeCloseTo(1.04);
    expect(calculateIncome(c, 1300000).tax).toBe(78000);
    expect(() => calculateIncome(c, 5000001)).toThrow("scope");
  });
  it("floors German formula inputs and outputs, not progression-zone rates", () => {
    expect(germanTax(12348)).toBe(0);
    expect(germanTax(17799)).toBe(1034);
    expect(germanTax(50000)).toBe(10548);
    expect(germanTax(50000.99)).toBe(germanTax(50000));
    expect(germanTax(300000)).toBe(115529);
  });
  it("applies the South African under-65 primary rebate", () => {
    const c = COUNTRIES.find((c) => c.slug === "south-africa")!;
    expect(calculateIncome(c, 99000).tax).toBe(0);
    expect(calculateIncome(c, 100000).tax).toBe(180);
  });
  it("floors Japan taxable income to 1000 yen", () => {
    const c = COUNTRIES.find((c) => c.slug === "japan")!;
    expect(calculateIncome(c, 7000999).tax).toBe(994454);
  });
  for (const c of COUNTRIES)
    it(`${c.name}: all boundaries stay finite, monotone and reconcile`, () => {
      const points = [
        0,
        1,
        ...c.brackets
          .filter((b) => Number.isFinite(b.upTo))
          .flatMap((b) => [b.upTo - 1, b.upTo, b.upTo + 1]),
        100000,
      ]
        .filter((x) => x >= 0 && x <= (c.maxIncome || Infinity))
        .sort((a, b) => a - b);
      let previous = 0;
      for (const income of points) {
        const r = calculateIncome(c, income);
        expect(r.tax).toBeGreaterThanOrEqual(previous - 0.001);
        expect(r.tax).toBeLessThanOrEqual(income);
        expect(Number.isFinite(r.tax)).toBe(true);
        expect(r.lines.reduce((a, l) => a + l.amount, 0)).toBeCloseTo(r.tax, 5);
        previous = r.tax;
      }
      expect(() => calculateIncome(c, NaN)).toThrow();
      expect(() => calculateIncome(c, -1)).toThrow();
      if (c.maxIncome)
        expect(() => calculateIncome(c, c.maxIncome! + 1)).toThrow();
    });
});
describe("Sales tax arithmetic", () => {
  it.each(COUNTRIES.map((c) => [c.name, c] as const))(
    "%s: reverses every supported preset",
    (_name, c) => {
      for (const preset of c.salesRates) {
        const a = calculateSales(1000, preset.rate, false),
          b = calculateSales(a.gross, preset.rate, true);
        expect(b.net).toBeCloseTo(1000, 8);
        expect(b.tax).toBeCloseTo(a.tax, 8);
        expect(a.net + a.tax).toBe(a.gross);
      }
    },
  );
  it("retains Quebec precision and distinguishes US base from national rates", () => {
    expect(
      COUNTRIES.find((c) => c.code === "CA")!.salesRates.find((r) =>
        r.label.includes("Quebec"),
      )!.rate,
    ).toBe(14.975);
    expect(calculateSales(100, 14.975, false).tax).toBeCloseTo(14.975);
    expect(COUNTRIES.find((c) => c.code === "US")!.salesNote).toContain(
      "no single US",
    );
  });
  it("rejects invalid amounts and rates", () => {
    for (const [amount, rate] of [
      [-1, 10],
      [Infinity, 20],
      [10, -1],
      [10, 101],
      [10, NaN],
    ])
      expect(() => calculateSales(amount, rate, false)).toThrow();
  });
});
describe("Tax content and route integrity", () => {
  it("publishes 20 complete country sets with matching guides and official references", () => {
    expect(COUNTRIES).toHaveLength(20);
    expect(BUSINESS).toHaveLength(20);
    expect(TOOLS.filter((t) => t.category === "tax")).toHaveLength(40);
    for (const c of COUNTRIES) {
      for (const slug of [incomeSlug(c), salesSlug(c)]) {
        expect(
          TOOLS.find((t) => t.slug === slug)!.faqs.length,
        ).toBeGreaterThanOrEqual(5);
        expect(GUIDES.some((g) => g.toolSlug === slug)).toBe(true);
        expect(PAGES.some((p) => p.path === `/${slug}`)).toBe(true);
      }
      const guide = BUSINESS.find((b) => b.country === c.slug)!;
      expect(businessSections(guide)).toHaveLength(5);
      expect(guide.documents.length).toBeGreaterThanOrEqual(5);
      expect(guide.laws.length).toBeGreaterThanOrEqual(4);
      expect(PAGES.some((p) => p.path === `/start-business/${c.slug}`)).toBe(
        true,
      );
      for (const source of [
        c.incomeSource,
        c.salesSource,
        guide.source,
        ...LEGAL_RESOURCES[c.slug],
      ])
        expect(new URL(source.url).protocol).toBe("https:");
    }
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(PAGES.length);
  });
});
