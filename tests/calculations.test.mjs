import test from "node:test";
import assert from "node:assert/strict";
import { calculateUnitEconomics, calculateTargetPrice, calculateBreakEvenUnits } from "../src/calculations.js";

test("calculates profit after variable costs and percentage plus fixed fees", () => {
  const result = calculateUnitEconomics({
    productCost: 18, shipping: 4, packaging: 1.25, marketing: 3,
    sellingPrice: 49.99, feeRatePercent: 12, fixedFee: 0.30
  });
  assert.equal(result.unitCost, 26.25);
  assert.ok(Math.abs(result.marketplaceFee - 6.2988) < 1e-10);
  assert.ok(Math.abs(result.profit - 17.4412) < 1e-10);
  assert.ok(Math.abs(result.margin - (17.4412 / 49.99 * 100)) < 1e-10);
});

test("returns a break-even price that covers costs and fees", () => {
  const result = calculateUnitEconomics({
    productCost: 20, shipping: 5, sellingPrice: 40,
    feeRatePercent: 10, fixedFee: 0.3
  });
  assert.ok(Math.abs(result.breakEvenPrice - (25.3 / 0.9)) < 1e-10);
});

test("returns null when marketplace fee rate makes break-even price impossible", () => {
  const result = calculateUnitEconomics({ productCost: 10, sellingPrice: 20, feeRatePercent: 100 });
  assert.equal(result.breakEvenPrice, null);
});

test("calculates target price for a requested margin", () => {
  assert.ok(Math.abs(calculateTargetPrice({
    unitCost: 26.25, fixedFee: 0.3, feeRatePercent: 12, targetMarginPercent: 25
  }) - (26.55 / 0.63)) < 1e-10);
});

test("rejects impossible target margins", () => {
  assert.equal(calculateTargetPrice({ unitCost: 10, feeRatePercent: 70, targetMarginPercent: 30 }), null);
});

test("rounds break-even unit requirement up to a whole sale", () => {
  assert.equal(calculateBreakEvenUnits(1000, 17.5), 58);
});

test("does not claim break-even when contribution is zero or negative", () => {
  assert.equal(calculateBreakEvenUnits(1000, 0), null);
  assert.equal(calculateBreakEvenUnits(1000, -2), null);
});

test("normalizes invalid and negative cost inputs to zero", () => {
  const result = calculateUnitEconomics({ productCost: -10, shipping: "not-a-number", sellingPrice: 10 });
  assert.equal(result.unitCost, 0);
  assert.equal(result.profit, 10);
});
