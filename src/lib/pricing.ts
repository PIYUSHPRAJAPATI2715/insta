/**
 * Pricing Engine with 40% Commission Split
 * 
 * Logic:
 * Total Amount = User Payment
 * SMM Fulfillment (60%) = Amount * 0.6
 * Profit (40%) = Amount * 0.4
 */

export interface ServiceCost {
    id: string;
    name: string;
    smmUnitCost: number; // Wholesale cost per 1000 units on SMM panel
}

export const SERVICES_CONFIG: ServiceCost[] = [
    { id: "followers", name: "Genuin Followers", smmUnitCost: 20 }, // ₹20 per 1000 wholesale
    { id: "likes", name: "Genuin Likes", smmUnitCost: 5 },       // ₹5 per 1000 wholesale
    { id: "views", name: "Genuin Views", smmUnitCost: 1 },       // ₹1 per 1000 wholesale
];

export function calculateUnitsForAmount(amount: number, smmUnitCost: number) {
    if (smmUnitCost <= 0) return 0;

    // 1. Calculate how much we spend on SMM (60% of user payment)
    const smmBudget = amount * 0.6;

    // 2. Calculate units based on wholesale cost per 1000
    // (Budget / smmUnitCost) * 1000
    const units = (smmBudget / smmUnitCost) * 1000;

    return Math.floor(units);
}

export function calculateCommissionSplits(amount: number) {
    return {
        userPaid: amount,
        smmCost: Number((amount * 0.6).toFixed(2)),
        yourProfit: Number((amount * 0.4).toFixed(2))
    };
}
