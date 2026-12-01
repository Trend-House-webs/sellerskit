// Pure calculation and data generation logic for SellerKit's 30 client-side tools.
// Decoupled from DOM so all calculations can be unit-tested deterministically.

export interface MarketplaceProfitInput {
  sellingPrice: number;
  buyerShippingPaid: number;
  cogs: number;
  shippingLabelCost: number;
  marketplaceFeePct: number;
  paymentProcessingPct: number;
  offsiteAdFeePct: number;
  fixedPerOrderFee: number;
}

export interface MarketplaceProfitResult {
  grossRevenue: number;
  marketplaceFee: number;
  paymentProcessingFee: number;
  offsiteAdFee: number;
  totalFees: number;
  totalCosts: number;
  netProfit: number;
  profitMarginPct: number;
  roiPct: number;
}

export function calculateMarketplaceProfit(input: MarketplaceProfitInput): MarketplaceProfitResult {
  const grossRevenue = Math.max(0, input.sellingPrice + input.buyerShippingPaid);
  const marketplaceFee = grossRevenue * (input.marketplaceFeePct / 100);
  const paymentProcessingFee = grossRevenue * (input.paymentProcessingPct / 100) + input.fixedPerOrderFee;
  const offsiteAdFee = grossRevenue * (input.offsiteAdFeePct / 100);
  const totalFees = marketplaceFee + paymentProcessingFee + offsiteAdFee;
  const totalCosts = input.cogs + input.shippingLabelCost + totalFees;
  const netProfit = grossRevenue - totalCosts;
  const profitMarginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
  const investedCapital = input.cogs + input.shippingLabelCost;
  const roiPct = investedCapital > 0 ? (netProfit / investedCapital) * 100 : 0;

  return {
    grossRevenue,
    marketplaceFee,
    paymentProcessingFee,
    offsiteAdFee,
    totalFees,
    totalCosts,
    netProfit,
    profitMarginPct,
    roiPct,
  };
}

export interface VariantOptionGroup {
  name: string;
  values: string[];
}

export interface GeneratedVariantRow {
  handle: string;
  title: string;
  sku: string;
  options: Record<string, string>;
  price: number;
  inventory: number;
  weightGrams: number;
}

export function generateCartesianVariants(
  productTitle: string,
  skuPrefix: string,
  basePrice: number,
  inventory: number,
  weightGrams: number,
  groups: VariantOptionGroup[]
): GeneratedVariantRow[] {
  const validGroups = groups
    .map((g) => ({
      name: g.name.trim() || 'Option',
      values: g.values.map((v) => v.trim()).filter(Boolean),
    }))
    .filter((g) => g.values.length > 0);

  const handle =
    productTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'product-item';

  if (validGroups.length === 0) {
    return [
      {
        handle,
        title: productTitle || 'Standard Item',
        sku: `${skuPrefix || 'SKU'}-01`,
        options: {},
        price: basePrice,
        inventory,
        weightGrams,
      },
    ];
  }

  let combinations: Record<string, string>[] = [{}];
  for (const group of validGroups) {
    const next: Record<string, string>[] = [];
    for (const combo of combinations) {
      for (const val of group.values) {
        next.push({ ...combo, [group.name]: val });
      }
    }
    combinations = next;
  }

  return combinations.map((opts, idx) => {
    const suffix = Object.values(opts)
      .map((v) => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4))
      .join('-');
    return {
      handle,
      title: productTitle || 'Product',
      sku: `${skuPrefix || 'SKU'}-${suffix || idx + 1}`,
      options: opts,
      price: basePrice,
      inventory,
      weightGrams,
    };
  });
}

export interface BundlePackInput {
  singlePrice: number;
  unitCogs: number;
  singleShippingCost: number;
  bundlePackagingCost: number;
  perUnitShippingSavings: number;
  feePct: number;
  pack2DiscountPct: number;
  pack3DiscountPct: number;
  customPackQty: number;
  customPackDiscountPct: number;
}

export interface BundleTierOutput {
  label: string;
  units: number;
  fullPrice: number;
  bundlePrice: number;
  customerSavings: number;
  totalCogs: number;
  shippingCost: number;
  platformFee: number;
  netProfit: number;
  marginPct: number;
}

export function calculateBundleComparison(input: BundlePackInput): BundleTierOutput[] {
  const tiers = [
    { label: 'Single Unit (1x)', units: 1, discountPct: 0 },
    { label: '2-Pack Bundle (2x)', units: 2, discountPct: input.pack2DiscountPct },
    { label: '3-Pack Bundle (3x)', units: 3, discountPct: input.pack3DiscountPct },
    {
      label: `Custom Pack (${Math.max(2, input.customPackQty)}x)`,
      units: Math.max(2, input.customPackQty),
      discountPct: input.customPackDiscountPct,
    },
  ];

  return tiers.map((t) => {
    const fullPrice = input.singlePrice * t.units;
    const bundlePrice = fullPrice * (1 - t.discountPct / 100);
    const customerSavings = fullPrice - bundlePrice;
    const totalCogs = input.unitCogs * t.units + (t.units > 1 ? input.bundlePackagingCost : 0);
    const shippingSavings = t.units > 1 ? (t.units - 1) * input.perUnitShippingSavings : 0;
    const shippingCost = Math.max(0, input.singleShippingCost * t.units - shippingSavings);
    const platformFee = bundlePrice * (input.feePct / 100);
    const netProfit = bundlePrice - totalCogs - shippingCost - platformFee;
    const marginPct = bundlePrice > 0 ? (netProfit / bundlePrice) * 100 : 0;

    return {
      label: t.label,
      units: t.units,
      fullPrice,
      bundlePrice,
      customerSavings,
      totalCogs,
      shippingCost,
      platformFee,
      netProfit,
      marginPct,
    };
  });
}

export interface ReturnLossInput {
  monthlyOrders: number;
  sellingPrice: number;
  returnRatePct: number;
  cogs: number;
  outboundShipping: number;
  returnShippingCost: number;
  restockingFeePct: number;
  inventoryRecoveryPct: number;
  platformFeePct: number;
  feesRefundedOnReturn: boolean;
}

export interface ReturnLossResult {
  monthlyReturnCount: number;
  keptOrdersCount: number;
  lossPerReturn: number;
  totalMonthlyReturnLoss: number;
  profitBeforeReturns: number;
  truePostReturnProfit: number;
  effectiveMarginPct: number;
}

export function calculateReturnRefundLoss(input: ReturnLossInput): ReturnLossResult {
  const monthlyReturnCount = input.monthlyOrders * (input.returnRatePct / 100);
  const keptOrdersCount = Math.max(0, input.monthlyOrders - monthlyReturnCount);
  const platformFeePerOrder = input.sellingPrice * (input.platformFeePct / 100);
  const unrecoveredCogs = input.cogs * (1 - input.inventoryRecoveryPct / 100);
  const restockingFeeCollected = input.sellingPrice * (input.restockingFeePct / 100);
  const nonRefundedPlatformFee = input.feesRefundedOnReturn ? 0 : platformFeePerOrder;

  const lossPerReturn = Math.max(
    0,
    unrecoveredCogs +
      input.outboundShipping +
      input.returnShippingCost +
      nonRefundedPlatformFee -
      restockingFeeCollected
  );
  const totalMonthlyReturnLoss = monthlyReturnCount * lossPerReturn;
  const profitPerKeptOrder =
    input.sellingPrice - input.cogs - input.outboundShipping - platformFeePerOrder;
  const profitBeforeReturns = input.monthlyOrders * profitPerKeptOrder;
  const truePostReturnProfit = keptOrdersCount * profitPerKeptOrder - totalMonthlyReturnLoss;
  const grossSales = input.monthlyOrders * input.sellingPrice;
  const effectiveMarginPct = grossSales > 0 ? (truePostReturnProfit / grossSales) * 100 : 0;

  return {
    monthlyReturnCount,
    keptOrdersCount,
    lossPerReturn,
    totalMonthlyReturnLoss,
    profitBeforeReturns,
    truePostReturnProfit,
    effectiveMarginPct,
  };
}

export interface BreakEvenRoasInput {
  sellingPrice: number;
  cogs: number;
  shippingCost: number;
  platformFeePct: number;
  targetNetMarginPct: number;
  conversionRatePct: number;
}

export interface BreakEvenRoasResult {
  platformFeeDollars: number;
  contributionMarginDollars: number;
  contributionMarginPct: number;
  breakEvenRoas: number;
  breakEvenAcosPct: number;
  targetRoas: number;
  maxAdSpendPerOrder: number;
  maxCpc: number;
}

export function calculateBreakEvenRoas(input: BreakEvenRoasInput): BreakEvenRoasResult {
  const platformFeeDollars = input.sellingPrice * (input.platformFeePct / 100);
  const contributionMarginDollars =
    input.sellingPrice - input.cogs - input.shippingCost - platformFeeDollars;
  const contributionMarginPct =
    input.sellingPrice > 0 ? (contributionMarginDollars / input.sellingPrice) * 100 : 0;
  const breakEvenRoas =
    contributionMarginDollars > 0 ? input.sellingPrice / contributionMarginDollars : 0;
  const breakEvenAcosPct = contributionMarginPct > 0 ? contributionMarginPct : 0;

  const targetProfitDollars = input.sellingPrice * (input.targetNetMarginPct / 100);
  const allowableAdSpendForTarget = Math.max(0, contributionMarginDollars - targetProfitDollars);
  const targetRoas =
    allowableAdSpendForTarget > 0 ? input.sellingPrice / allowableAdSpendForTarget : 0;
  const maxAdSpendPerOrder = Math.max(0, contributionMarginDollars);
  const maxCpc = maxAdSpendPerOrder * (input.conversionRatePct / 100);

  return {
    platformFeeDollars,
    contributionMarginDollars,
    contributionMarginPct,
    breakEvenRoas,
    breakEvenAcosPct,
    targetRoas,
    maxAdSpendPerOrder,
    maxCpc,
  };
}

export interface DimWeightInput {
  length: number;
  width: number;
  height: number;
  actualWeight: number;
  divisor: number;
}

export interface DimWeightResult {
  cubicSize: number;
  dimWeight: number;
  billableWeight: number;
  isDimBilled: boolean;
  weightDifference: number;
}

export function calculateDimWeight(input: DimWeightInput): DimWeightResult {
  const cubicSize = Math.max(0, input.length * input.width * input.height);
  const rawDim = input.divisor > 0 ? cubicSize / input.divisor : 0;
  const dimWeight = Math.ceil(rawDim * 10) / 10;
  const billableWeight = Math.max(input.actualWeight, dimWeight);
  const isDimBilled = dimWeight > input.actualWeight;
  const weightDifference = Math.abs(dimWeight - input.actualWeight);

  return {
    cubicSize,
    dimWeight,
    billableWeight,
    isDimBilled,
    weightDifference,
  };
}

export interface SafetyStockInput {
  avgDailySales: number;
  maxDailySales: number;
  avgLeadTimeDays: number;
  maxLeadTimeDays: number;
  currentInventory: number;
}

export interface SafetyStockResult {
  safetyStockUnits: number;
  leadTimeDemandUnits: number;
  reorderPointUnits: number;
  daysOfCover: number;
  needsReorderNow: boolean;
}

export function calculateSafetyStock(input: SafetyStockInput): SafetyStockResult {
  const safetyStockUnits = Math.max(
    0,
    Math.ceil(
      input.maxDailySales * input.maxLeadTimeDays - input.avgDailySales * input.avgLeadTimeDays
    )
  );
  const leadTimeDemandUnits = Math.ceil(input.avgDailySales * input.avgLeadTimeDays);
  const reorderPointUnits = leadTimeDemandUnits + safetyStockUnits;
  const daysOfCover = input.avgDailySales > 0 ? input.currentInventory / input.avgDailySales : 0;
  const needsReorderNow = input.currentInventory <= reorderPointUnits;

  return {
    safetyStockUnits,
    leadTimeDemandUnits,
    reorderPointUnits,
    daysOfCover,
    needsReorderNow,
  };
}

export interface EoqInput {
  annualDemandUnits: number;
  orderSetupCost: number;
  annualHoldingCostPerUnit: number;
}

export interface EoqResult {
  eoqUnits: number;
  ordersPerYear: number;
  daysBetweenOrders: number;
  annualOrderingCost: number;
  annualHoldingCost: number;
  totalAnnualInventoryCost: number;
}

export function calculateEoq(input: EoqInput): EoqResult {
  if (
    input.annualDemandUnits <= 0 ||
    input.orderSetupCost <= 0 ||
    input.annualHoldingCostPerUnit <= 0
  ) {
    return {
      eoqUnits: 0,
      ordersPerYear: 0,
      daysBetweenOrders: 0,
      annualOrderingCost: 0,
      annualHoldingCost: 0,
      totalAnnualInventoryCost: 0,
    };
  }
  const exactEoq = Math.sqrt(
    (2 * input.annualDemandUnits * input.orderSetupCost) / input.annualHoldingCostPerUnit
  );
  const eoqUnits = Math.max(1, Math.round(exactEoq));
  const ordersPerYear = input.annualDemandUnits / eoqUnits;
  const daysBetweenOrders = ordersPerYear > 0 ? 365 / ordersPerYear : 0;
  const annualOrderingCost = ordersPerYear * input.orderSetupCost;
  const annualHoldingCost = (eoqUnits / 2) * input.annualHoldingCostPerUnit;
  const totalAnnualInventoryCost = annualOrderingCost + annualHoldingCost;

  return {
    eoqUnits,
    ordersPerYear,
    daysBetweenOrders,
    annualOrderingCost,
    annualHoldingCost,
    totalAnnualInventoryCost,
  };
}

export function computeUpcACheckDigit(elevenDigits: string): string {
  const clean = elevenDigits.replace(/\D/g, '').padStart(11, '0').slice(0, 11);
  let oddSum = 0;
  let evenSum = 0;
  for (let i = 0; i < 11; i++) {
    const digit = parseInt(clean[i], 10);
    if (i % 2 === 0) {
      oddSum += digit;
    } else {
      evenSum += digit;
    }
  }
  const total = oddSum * 3 + evenSum;
  const check = (10 - (total % 10)) % 10;
  return `${clean}${check}`;
}

export function computeEan13CheckDigit(twelveDigits: string): string {
  const clean = twelveDigits.replace(/\D/g, '').padStart(12, '0').slice(0, 12);
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = parseInt(clean[i], 10);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  const check = (10 - (sum % 10)) % 10;
  return `${clean}${check}`;
}

export interface BannedWordMatch {
  term: string;
  category: 'Medical / Health Claim' | 'Superlative / Guarantee' | 'Promo / Urgency Hype' | 'External Directing';
  reason: string;
  suggestion: string;
}

export const BANNED_WORD_DICTIONARY: BannedWordMatch[] = [
  {
    term: 'cure',
    category: 'Medical / Health Claim',
    reason: 'Restricted disease mitigation claim under FDA & Amazon policy.',
    suggestion: 'soothe / support comfort',
  },
  {
    term: 'heals',
    category: 'Medical / Health Claim',
    reason: 'Implies medical healing efficacy that can trigger listing suppression.',
    suggestion: 'nourishes / helps restore appearance',
  },
  {
    term: 'miracle',
    category: 'Medical / Health Claim',
    reason: 'Exaggerated unverified performance claim.',
    suggestion: 'high-performance / targeted',
  },
  {
    term: 'antibacterial',
    category: 'Medical / Health Claim',
    reason: 'FIFRA pesticide registration trigger word on Amazon.',
    suggestion: 'easy-to-clean / odor-resistant',
  },
  {
    term: 'antimicrobial',
    category: 'Medical / Health Claim',
    reason: 'Pesticide compliance flag unless EPA registration number is provided.',
    suggestion: 'moisture-wicking / fresh-finish',
  },
  {
    term: '100% guaranteed',
    category: 'Superlative / Guarantee',
    reason: 'Unqualified warranty or satisfaction claim flagged by marketplaces.',
    suggestion: 'quality-inspected / durable construction',
  },
  {
    term: 'best seller',
    category: 'Superlative / Guarantee',
    reason: 'Prohibited badge impersonation in product titles and bullets.',
    suggestion: 'customer-favorite design / popular choice',
  },
  {
    term: 'risk-free',
    category: 'Superlative / Guarantee',
    reason: 'Subjective guarantee claim disallowed in bullet copy.',
    suggestion: 'backed by standard return policy',
  },
  {
    term: 'free shipping',
    category: 'Promo / Urgency Hype',
    reason: 'Promotional fulfillment text belongs in offer settings, not evergreen catalog text.',
    suggestion: 'ships ready to gift',
  },
  {
    term: 'limited time sale',
    category: 'Promo / Urgency Hype',
    reason: 'Temporary pricing claims violate catalog title/bullet rules.',
    suggestion: 'value pack / multi-use set',
  },
  {
    term: 'buy now',
    category: 'Promo / Urgency Hype',
    reason: 'Aggressive CTA phrasing flagged by marketplace quality bots.',
    suggestion: 'ideal for daily kitchen use',
  },
  {
    term: 'www.',
    category: 'External Directing',
    reason: 'External URLs divert transactions off-platform and risk account suspension.',
    suggestion: 'Remove URL and reference your brand store name only',
  },
  {
    term: '.com',
    category: 'External Directing',
    reason: 'Domain references are treated as off-marketplace fee circumvention.',
    suggestion: 'Remove domain extension',
  },
];

export function scanListingForBannedWords(text: string): BannedWordMatch[] {
  const lower = text.toLowerCase();
  return BANNED_WORD_DICTIONARY.filter((entry) => lower.includes(entry.term.toLowerCase()));
}

export interface PalletFitInput {
  cartonLength: number;
  cartonWidth: number;
  cartonHeight: number;
  cartonWeight: number;
  palletLength: number;
  palletWidth: number;
  maxStackHeight: number;
  maxPalletWeight: number;
}

export interface PalletFitResult {
  cartonsPerLayer: number;
  maxLayersByHeight: number;
  totalCartonsByGeometry: number;
  maxCartonsByWeight: number;
  totalStackableCartons: number;
  totalCargoWeight: number;
  volumeUtilizationPct: number;
  limitingFactor: 'Height / Volume' | 'Weight Limit';
}

export function calculatePalletFit(input: PalletFitInput): PalletFitResult {
  if (
    input.cartonLength <= 0 ||
    input.cartonWidth <= 0 ||
    input.cartonHeight <= 0 ||
    input.cartonWeight <= 0
  ) {
    return {
      cartonsPerLayer: 0,
      maxLayersByHeight: 0,
      totalCartonsByGeometry: 0,
      maxCartonsByWeight: 0,
      totalStackableCartons: 0,
      totalCargoWeight: 0,
      volumeUtilizationPct: 0,
      limitingFactor: 'Height / Volume',
    };
  }

  const orientA =
    Math.floor(input.palletLength / input.cartonLength) *
    Math.floor(input.palletWidth / input.cartonWidth);
  const orientB =
    Math.floor(input.palletLength / input.cartonWidth) *
    Math.floor(input.palletWidth / input.cartonLength);
  const cartonsPerLayer = Math.max(orientA, orientB);
  const maxLayersByHeight = Math.max(0, Math.floor(input.maxStackHeight / input.cartonHeight));
  const totalCartonsByGeometry = cartonsPerLayer * maxLayersByHeight;
  const maxCartonsByWeight = Math.max(0, Math.floor(input.maxPalletWeight / input.cartonWeight));
  const totalStackableCartons = Math.min(totalCartonsByGeometry, maxCartonsByWeight);
  const totalCargoWeight = totalStackableCartons * input.cartonWeight;

  const cartonVol = input.cartonLength * input.cartonWidth * input.cartonHeight;
  const palletEnvelopeVol = input.palletLength * input.palletWidth * input.maxStackHeight;
  const volumeUtilizationPct =
    palletEnvelopeVol > 0 ? ((totalStackableCartons * cartonVol) / palletEnvelopeVol) * 100 : 0;

  return {
    cartonsPerLayer,
    maxLayersByHeight,
    totalCartonsByGeometry,
    maxCartonsByWeight,
    totalStackableCartons,
    totalCargoWeight,
    volumeUtilizationPct,
    limitingFactor:
      maxCartonsByWeight < totalCartonsByGeometry ? 'Weight Limit' : 'Height / Volume',
  };
}
