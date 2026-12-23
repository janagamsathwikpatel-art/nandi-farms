export type MilkType = "Cow Milk" | "Buffalo Milk";
export type MilkPlanDays = 7 | 15 | 30;

// Listed subscription sale prices on eveggie.in, checked December 2026.
const PLAN_PRICES: Record<MilkType, Record<number, Record<MilkPlanDays, number>>> = {
  "Cow Milk": {
    0.5: { 7: 406, 15: 840, 30: 1620 },
    1: { 7: 770, 15: 1620, 30: 3180 },
  },
  "Buffalo Milk": {
    0.5: { 7: 364, 15: 765, 30: 1500 },
    1: { 7: 714, 15: 1515, 30: 3000 },
    1.5: { 7: 1078, 15: 2280, 30: 4500 },
    2: { 7: 1428, 15: 3030, 30: 6000 },
  },
};

export function getListedMilkPlanPrice(milk: MilkType, litres: number, days: MilkPlanDays): number | null {
  return PLAN_PRICES[milk][litres]?.[days] ?? null;
}
