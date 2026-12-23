export type MilkType = "Cow Milk" | "Buffalo Milk";
export type MilkPlanDays = 7 | 15 | 30;

// Cow daily bottle prices supplied by Nandi: 500 ml ₹55, 1 L ₹110.
// Buffalo subscription totals are the listed plan prices previously supplied.
const PLAN_PRICES: Record<MilkType, Record<number, Record<MilkPlanDays, number>>> = {
  "Cow Milk": {
    0.5: { 7: 385, 15: 825, 30: 1650 },
    1: { 7: 770, 15: 1650, 30: 3300 },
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
