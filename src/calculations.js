const nonNegative = value => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
};

/**
 * Calculate one-order ecommerce economics.
 * Percentage marketplace fees are applied to the entered selling price.
 */
export function calculateUnitEconomics({
  productCost = 0,
  shipping = 0,
  packaging = 0,
  marketing = 0,
  sellingPrice = 0,
  feeRatePercent = 0,
  fixedFee = 0,
  otherFees = 0
} = {}) {
  const cost = nonNegative(productCost);
  const delivery = nonNegative(shipping);
  const pack = nonNegative(packaging);
  const promotion = nonNegative(marketing);
  const price = nonNegative(sellingPrice);
  const feeRate = nonNegative(feeRatePercent) / 100;
  const fixed = nonNegative(fixedFee);
  const extra = nonNegative(otherFees);
  const unitCost = cost + delivery + pack + promotion;
  const percentageFee = price * feeRate;
  const marketplaceFee = percentageFee + fixed + extra;
  const profit = price - unitCost - marketplaceFee;
  const margin = price > 0 ? (profit / price) * 100 : 0;
  const feeFactor = 1 - feeRate;
  const breakEvenPrice = feeFactor > 0 ? (unitCost + fixed + extra) / feeFactor : null;

  return {
    unitCost,
    percentageFee,
    fixedFee: fixed,
    otherFees: extra,
    marketplaceFee,
    totalCosts: unitCost + marketplaceFee,
    profit,
    margin,
    breakEvenPrice,
    contribution: profit
  };
}

/** Return the required price, or null when the requested margin is impossible. */
export function calculateTargetPrice({ unitCost = 0, fixedFee = 0, otherFees = 0, feeRatePercent = 0, targetMarginPercent = 0 } = {}) {
  const rate = nonNegative(feeRatePercent) / 100;
  const margin = nonNegative(targetMarginPercent) / 100;
  const denominator = 1 - rate - margin;
  if (denominator <= Number.EPSILON * 8) return null;
  return (nonNegative(unitCost) + nonNegative(fixedFee) + nonNegative(otherFees)) / denominator;
}

/** Return whole units needed, or null when contribution cannot cover fixed costs. */
export function calculateBreakEvenUnits(monthlyFixedCosts, contributionPerSale) {
  const fixedCosts = nonNegative(monthlyFixedCosts);
  const contribution = Number(contributionPerSale);
  if (!Number.isFinite(contribution) || contribution <= 0) return null;
  return Math.ceil(fixedCosts / contribution);
}
