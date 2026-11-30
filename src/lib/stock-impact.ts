export interface StockImpactInputs {
  packsAtRisk: number;
  rescuedPercent: number;
  pricePerPackUsd: number;
  discountPercent: number;
  disposalKgCo2ePerPack: number;
}

// Fictional demonstration assumptions, not country data or measured impact factors.
export const exampleStockInputs: StockImpactInputs = {
  packsAtRisk: 10_000,
  rescuedPercent: 60,
  pricePerPackUsd: 10,
  discountPercent: 40,
  disposalKgCo2ePerPack: 0.1,
};

export function calculateStockImpact(inputs: StockImpactInputs) {
  if (Object.values(inputs).some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("Scenario inputs must be finite, non-negative numbers.");
  }
  if (inputs.rescuedPercent > 100 || inputs.discountPercent > 100) {
    throw new Error("Scenario percentages must not exceed 100.");
  }
  if (!Number.isInteger(inputs.packsAtRisk)) {
    throw new Error("Stock must be a whole number of packs.");
  }
  const packsSaved = Math.floor((inputs.packsAtRisk * inputs.rescuedPercent) / 100);
  return {
    packsSaved,
    disposalEmissionsAvoidedKg: packsSaved * inputs.disposalKgCo2ePerPack,
    buyerSavingsUsd: (packsSaved * inputs.pricePerPackUsd * inputs.discountPercent) / 100,
  };
}
