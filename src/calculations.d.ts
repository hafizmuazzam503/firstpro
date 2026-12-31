export interface UnitEconomicsInput {
  productCost?: number;
  shipping?: number;
  packaging?: number;
  marketing?: number;
  sellingPrice?: number;
  feeRatePercent?: number;
  fixedFee?: number;
  otherFees?: number;
}
export interface UnitEconomicsResult {
  unitCost: number;
  percentageFee: number;
  fixedFee: number;
  otherFees: number;
  marketplaceFee: number;
  totalCosts: number;
  profit: number;
  margin: number;
  breakEvenPrice: number | null;
  contribution: number;
}
export function calculateUnitEconomics(input?: UnitEconomicsInput): UnitEconomicsResult;
export function calculateTargetPrice(input?: { unitCost?: number; fixedFee?: number; otherFees?: number; feeRatePercent?: number; targetMarginPercent?: number }): number | null;
export function calculateBreakEvenUnits(monthlyFixedCosts: number, contributionPerSale: number): number | null;
