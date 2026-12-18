/**
 * Reference prices for the renovation calculator (tool 2), excl. VAT.
 * ARLY Construct maintains these — change the numbers here, rebuild, done.
 * Ranges are [low, high]. Presentation example was €750–1,500/m² (standard). Dec 2026: basic −30%, standard −40%, premium −50%.
 */
export type Level = "basic" | "standard" | "premium";
export const LEVELS: Level[] = ["basic", "standard", "premium"];

/** Full renovation, per m² of living area. Includes every item below — nothing is added on top. */
export const fullRenovationPerM2: Record<Level, [number, number]> = {
  basic: [350, 630],
  standard: [450, 900],
  premium: [700, 1200],
};

export type ItemUnit = "m2" | "piece";
export interface PriceItem {
  id: string;
  unit: ItemUnit;
  /** For m² items: the share of the living area the item usually covers (walls ≈ 2.6× floor for paint). */
  areaFactor?: number;
  price: Record<Level, [number, number]>;
}

export const partialItems: PriceItem[] = [
  { id: "floor", unit: "m2", areaFactor: 1, price: { basic: [28, 49], standard: [42, 72], premium: [60, 110] } },
  { id: "paint", unit: "m2", areaFactor: 2.6, price: { basic: [8, 14], standard: [11, 18], premium: [14, 23] } },
  { id: "plaster", unit: "m2", areaFactor: 2.6, price: { basic: [15, 22], standard: [17, 25], premium: [19, 28] } },
  { id: "ceiling", unit: "m2", areaFactor: 1, price: { basic: [25, 39], standard: [30, 48], premium: [38, 60] } },
  { id: "electric", unit: "m2", areaFactor: 1, price: { basic: [32, 49], standard: [39, 60], premium: [48, 75] } },
  { id: "plumbing", unit: "m2", areaFactor: 1, price: { basic: [25, 42], standard: [33, 54], premium: [43, 65] } },
  { id: "heating", unit: "m2", areaFactor: 1, price: { basic: [42, 63], standard: [51, 78], premium: [60, 95] } },
  { id: "bathroom", unit: "piece", price: { basic: [6300, 9800], standard: [8400, 14400], premium: [12000, 21000] } },
  { id: "kitchen", unit: "piece", price: { basic: [5600, 9800], standard: [8400, 15600], premium: [13000, 25000] } },
  { id: "roofInsulation", unit: "m2", areaFactor: 0.7, price: { basic: [49, 77], standard: [60, 90], premium: [70, 105] } },
  { id: "facade", unit: "m2", areaFactor: 0.9, price: { basic: [63, 98], standard: [78, 114], premium: [90, 130] } },
];

/** Round to a "quote-like" number. */
export function roundPrice(n: number) {
  return n >= 10000 ? Math.round(n / 500) * 500 : Math.round(n / 100) * 100;
}
