import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMarketplaceProfit,
  generateCartesianVariants,
  calculateBundleComparison,
  calculateReturnRefundLoss,
  calculateBreakEvenRoas,
  calculateDimWeight,
  calculateSafetyStock,
  calculateEoq,
  computeUpcACheckDigit,
  computeEan13CheckDigit,
  scanListingForBannedWords,
  calculatePalletFit,
} from './calculations';

test('calculateMarketplaceProfit computes net profit, margin, and ROI accurately', () => {
  const res = calculateMarketplaceProfit({
    sellingPrice: 40,
    buyerShippingPaid: 5,
    cogs: 12,
    shippingLabelCost: 4.5,
    marketplaceFeePct: 10,
    paymentProcessingPct: 3,
    offsiteAdFeePct: 0,
    fixedPerOrderFee: 0.3,
  });
  assert.equal(res.grossRevenue, 45);
  assert.equal(res.marketplaceFee, 4.5);
  assert.equal(Math.round(res.paymentProcessingFee * 100) / 100, 1.65);
  assert.equal(Math.round(res.netProfit * 100) / 100, 22.35);
  assert.ok(res.profitMarginPct > 49 && res.profitMarginPct < 50);
});

test('generateCartesianVariants generates full Cartesian product combinations', () => {
  const rows = generateCartesianVariants('Organic Cotton Tee', 'TEE', 24.99, 50, 220, [
    { name: 'Size', values: ['S', 'M', 'L'] },
    { name: 'Color', values: ['Black', 'White'] },
  ]);
  assert.equal(rows.length, 6);
  assert.equal(rows[0].sku, 'TEE-S-BLAC');
  assert.equal(rows[5].options.Size, 'L');
  assert.equal(rows[5].options.Color, 'White');
});

test('calculateBreakEvenRoas computes contribution margin, break-even ROAS, and max CPC', () => {
  const res = calculateBreakEvenRoas({
    sellingPrice: 60,
    cogs: 18,
    shippingCost: 6,
    platformFeePct: 10,
    targetNetMarginPct: 15,
    conversionRatePct: 2.5,
  });
  // contribution = 60 - 18 - 6 - 6 = 30
  assert.equal(res.contributionMarginDollars, 30);
  assert.equal(res.contributionMarginPct, 50);
  assert.equal(res.breakEvenRoas, 2.0);
  assert.equal(res.maxCpc, 0.75);
});

test('calculateDimWeight compares dimensional weight against actual weight', () => {
  const res = calculateDimWeight({
    length: 18,
    width: 14,
    height: 12,
    actualWeight: 10,
    divisor: 139,
  });
  // 18*14*12 = 3024 / 139 = 21.755 -> ceil to 0.1 = 21.8
  assert.equal(res.cubicSize, 3024);
  assert.equal(res.dimWeight, 21.8);
  assert.equal(res.billableWeight, 21.8);
  assert.equal(res.isDimBilled, true);
});

test('calculateSafetyStock and calculateEoq return expected inventory thresholds', () => {
  const ss = calculateSafetyStock({
    avgDailySales: 15,
    maxDailySales: 25,
    avgLeadTimeDays: 14,
    maxLeadTimeDays: 20,
    currentInventory: 380,
  });
  // safetyStock = 25*20 - 15*14 = 500 - 210 = 290; ROP = 210 + 290 = 500
  assert.equal(ss.safetyStockUnits, 290);
  assert.equal(ss.reorderPointUnits, 500);
  assert.equal(ss.needsReorderNow, true);

  const eoq = calculateEoq({
    annualDemandUnits: 5000,
    orderSetupCost: 120,
    annualHoldingCostPerUnit: 3,
  });
  // sqrt(2 * 5000 * 120 / 3) = sqrt(400000) = 632.45 -> 632
  assert.equal(eoq.eoqUnits, 632);
});

test('UPC-A and EAN-13 check digits and banned words scanner work accurately', () => {
  const upc = computeUpcACheckDigit('03600029145');
  assert.equal(upc, '036000291452');

  const ean = computeEan13CheckDigit('400638133393');
  assert.equal(ean, '4006381333931');

  const matches = scanListingForBannedWords('Miracle antibacterial cream with 100% guaranteed cure');
  assert.ok(matches.length >= 3);
});

test('calculateBundleComparison, calculateReturnRefundLoss, and calculatePalletFit work', () => {
  const bundles = calculateBundleComparison({
    singlePrice: 25,
    unitCogs: 7,
    singleShippingCost: 4.5,
    bundlePackagingCost: 0.6,
    perUnitShippingSavings: 2.25,
    feePct: 12,
    pack2DiscountPct: 10,
    pack3DiscountPct: 15,
    customPackQty: 5,
    customPackDiscountPct: 20,
  });
  assert.equal(bundles.length, 4);
  assert.equal(bundles[1].bundlePrice, 45);

  const returns = calculateReturnRefundLoss({
    monthlyOrders: 500,
    sellingPrice: 50,
    returnRatePct: 8,
    cogs: 15,
    outboundShipping: 5,
    returnShippingCost: 5,
    restockingFeePct: 0,
    inventoryRecoveryPct: 50,
    platformFeePct: 12,
    feesRefundedOnReturn: true,
  });
  assert.equal(returns.monthlyReturnCount, 40);

  const pallet = calculatePalletFit({
    cartonLength: 16,
    cartonWidth: 12,
    cartonHeight: 12,
    cartonWeight: 25,
    palletLength: 48,
    palletWidth: 40,
    maxStackHeight: 60,
    maxPalletWeight: 1500,
  });
  assert.ok(pallet.cartonsPerLayer > 0);
  assert.ok(pallet.totalStackableCartons > 0);
});
