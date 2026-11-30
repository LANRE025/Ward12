import { describe, expect, it } from "vitest";

import { calculateStockImpact, exampleStockInputs } from "../lib/stock-impact";

describe("Fictional near-expiry stock scenario", () => {
  it("saves 6,000 packs from 10,000 packs at 60% rescue", () => {
    expect(calculateStockImpact(exampleStockInputs).packsSaved).toBe(6_000);
  });

  it("models 600 kg CO2e avoided with the fictional 0.1 kg disposal factor", () => {
    expect(calculateStockImpact(exampleStockInputs).disposalEmissionsAvoidedKg).toBe(600);
  });

  it("models $24,000 buyer savings at $10 per pack and a 40% discount", () => {
    expect(calculateStockImpact(exampleStockInputs).buyerSavingsUsd).toBe(24_000);
  });

  it("returns zero impact when none of the stock is rescued", () => {
    expect(calculateStockImpact({ ...exampleStockInputs, rescuedPercent: 0 })).toEqual({
      packsSaved: 0,
      disposalEmissionsAvoidedKg: 0,
      buyerSavingsUsd: 0,
    });
  });

  it("counts only whole medication packs", () => {
    expect(
      calculateStockImpact({ ...exampleStockInputs, packsAtRisk: 3, rescuedPercent: 50 })
        .packsSaved,
    ).toBe(1);
  });

  it("limits rescue and discount percentages to 100%", () => {
    expect(() => calculateStockImpact({ ...exampleStockInputs, rescuedPercent: 101 })).toThrow();
    expect(() => calculateStockImpact({ ...exampleStockInputs, discountPercent: 101 })).toThrow();
  });

  it("rejects invalid, negative, or fractional stock inputs", () => {
    expect(() => calculateStockImpact({ ...exampleStockInputs, pricePerPackUsd: -1 })).toThrow();
    expect(() =>
      calculateStockImpact({ ...exampleStockInputs, disposalKgCo2ePerPack: Number.NaN }),
    ).toThrow();
    expect(() => calculateStockImpact({ ...exampleStockInputs, packsAtRisk: 1.5 })).toThrow();
  });
});
