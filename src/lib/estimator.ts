export type HouseMap = {
  id: string;
  title: string;
  marla: number;
  dimensions: string;
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  floors: number;
  style: "Modern" | "Spanish" | "Classical" | "Minimalist";
  facing: string;
  price: number;
  featured?: boolean;
};

export const HOUSE_MAPS: HouseMap[] = [
  { id: "MC-301", title: "Modern Compact Villa", marla: 3, dimensions: "20x45", bedrooms: 2, bathrooms: 3, kitchens: 1, floors: 2, style: "Modern", facing: "East", price: 4500, featured: true },
  { id: "MC-501", title: "Signature 5 Marla", marla: 5, dimensions: "25x50", bedrooms: 3, bathrooms: 4, kitchens: 1, floors: 2, style: "Modern", facing: "North", price: 6500, featured: true },
  { id: "MC-502", title: "Spanish Corner", marla: 5, dimensions: "25x50", bedrooms: 3, bathrooms: 4, kitchens: 1, floors: 2, style: "Spanish", facing: "West", price: 6500 },
  { id: "MC-701", title: "Executive 7 Marla", marla: 7, dimensions: "30x60", bedrooms: 4, bathrooms: 5, kitchens: 2, floors: 2, style: "Modern", facing: "South", price: 8500 },
  { id: "MC-1001", title: "Grand 10 Marla", marla: 10, dimensions: "35x65", bedrooms: 4, bathrooms: 5, kitchens: 2, floors: 2, style: "Classical", facing: "East", price: 11000, featured: true },
  { id: "MC-1002", title: "Minimalist 10 Marla", marla: 10, dimensions: "35x65", bedrooms: 4, bathrooms: 5, kitchens: 2, floors: 3, style: "Minimalist", facing: "North", price: 12500 },
  { id: "MC-2001", title: "1 Kanal Estate", marla: 20, dimensions: "50x90", bedrooms: 6, bathrooms: 7, kitchens: 2, floors: 2, style: "Classical", facing: "East", price: 18500, featured: true },
  { id: "MC-2002", title: "1 Kanal Modern Manor", marla: 20, dimensions: "50x90", bedrooms: 5, bathrooms: 6, kitchens: 2, floors: 3, style: "Modern", facing: "West", price: 21000 },
  { id: "MC-2003", title: "Spanish Kanal Retreat", marla: 20, dimensions: "50x90", bedrooms: 6, bathrooms: 7, kitchens: 2, floors: 2, style: "Spanish", facing: "South", price: 19500 },
];

// PKR per sq. ft. base rates
export const CLASS_RATES = {
  "A+": { label: "A+ Luxury", grey: 2600, finishing: 3400 },
  A: { label: "A Standard", grey: 2100, finishing: 2500 },
  B: { label: "B Budget", grey: 1600, finishing: 1700 },
} as const;

export type ConstructionClass = keyof typeof CLASS_RATES;

export const LOCATIONS = [
  { id: "lhr", name: "Lahore", multiplier: 1.0 },
  { id: "khi", name: "Karachi", multiplier: 1.08 },
  { id: "isb", name: "Islamabad", multiplier: 1.12 },
  { id: "rwp", name: "Rawalpindi", multiplier: 1.03 },
  { id: "fsd", name: "Faisalabad", multiplier: 0.95 },
  { id: "mul", name: "Multan", multiplier: 0.92 },
  { id: "pew", name: "Peshawar", multiplier: 0.98 },
];

export const PLOT_SIZES = [
  { id: "3m", label: "3 Marla", sqft: 675 },
  { id: "5m", label: "5 Marla", sqft: 1125 },
  { id: "7m", label: "7 Marla", sqft: 1575 },
  { id: "10m", label: "10 Marla", sqft: 2250 },
  { id: "1k", label: "1 Kanal", sqft: 4500 },
];

export type EstimatorInput = {
  sqft: number;
  floors: number;
  klass: ConstructionClass;
  locationMultiplier: number;
};

export type EstimatorResult = {
  totalArea: number;
  greyCost: number;
  finishingCost: number;
  total: number;
  breakdown: { name: string; value: number; group: "Grey" | "Finishing" }[];
  boq: { item: string; unit: string; qty: number; rate: number; amount: number }[];
};

export function estimate({ sqft, floors, klass, locationMultiplier }: EstimatorInput): EstimatorResult {
  const totalArea = sqft * floors;
  const rates = CLASS_RATES[klass];
  const grey = totalArea * rates.grey * locationMultiplier;
  const finishing = totalArea * rates.finishing * locationMultiplier;

  const breakdown = [
    { name: "Cement", value: grey * 0.28, group: "Grey" as const },
    { name: "Steel", value: grey * 0.32, group: "Grey" as const },
    { name: "Bricks", value: grey * 0.14, group: "Grey" as const },
    { name: "Sand & Crush", value: grey * 0.10, group: "Grey" as const },
    { name: "Labor (Grey)", value: grey * 0.16, group: "Grey" as const },
    { name: "Tiles & Marble", value: finishing * 0.24, group: "Finishing" as const },
    { name: "Paint", value: finishing * 0.10, group: "Finishing" as const },
    { name: "Woodwork", value: finishing * 0.22, group: "Finishing" as const },
    { name: "Sanitary", value: finishing * 0.14, group: "Finishing" as const },
    { name: "Electrical", value: finishing * 0.12, group: "Finishing" as const },
    { name: "Labor (Finishing)", value: finishing * 0.18, group: "Finishing" as const },
  ];

  const boq = [
    { item: "Cement (bags)", unit: "bags", qty: Math.round(totalArea * 0.85), rate: 1350 },
    { item: "Steel (tons)", unit: "tons", qty: +(totalArea * 0.0042).toFixed(2), rate: 285000 },
    { item: "Bricks", unit: "pcs", qty: Math.round(totalArea * 65), rate: 22 },
    { item: "Sand", unit: "cft", qty: Math.round(totalArea * 1.2), rate: 65 },
    { item: "Crush", unit: "cft", qty: Math.round(totalArea * 0.9), rate: 95 },
    { item: "Tiles / Marble", unit: "sq.ft", qty: Math.round(totalArea * 0.9), rate: klass === "A+" ? 450 : klass === "A" ? 320 : 220 },
    { item: "Paint", unit: "gallons", qty: Math.round(totalArea * 0.02), rate: 5200 },
  ].map((b) => ({ ...b, amount: Math.round(b.qty * b.rate) }));

  return {
    totalArea,
    greyCost: Math.round(grey),
    finishingCost: Math.round(finishing),
    total: Math.round(grey + finishing),
    breakdown: breakdown.map((b) => ({ ...b, value: Math.round(b.value) })),
    boq,
  };
}

export function formatPKR(n: number): string {
  if (n >= 1_00_00_000) return `PKR ${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (n >= 1_00_000) return `PKR ${(n / 1_00_000).toFixed(2)} Lakh`;
  return `PKR ${n.toLocaleString("en-PK")}`;
}
