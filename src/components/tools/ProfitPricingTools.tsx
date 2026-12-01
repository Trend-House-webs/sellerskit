import React, { useState } from 'react';
import {
  Download,
  RotateCcw,
  Copy,
  Check,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import {
  calculateMarketplaceProfit,
  calculateBundleComparison,
  calculateReturnRefundLoss,
  calculateBreakEvenRoas,
} from '../../utils/calculations';
import { downloadCSV } from '../../utils/exporters';

const fmtUSD = (val: number) =>
  `${val < 0 ? '-' : ''}$${Math.abs(val).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const fmtPct = (val: number) => `${val.toFixed(1)}%`;

// ---------------------------------------------------------------------------
// 2. Etsy / eBay / TikTok Shop Profit Calculator
// ---------------------------------------------------------------------------
export function MarketplaceProfitTool() {
  const [platform, setPlatform] = useState<'Etsy' | 'eBay' | 'TikTok Shop' | 'Custom'>('Etsy');
  const [sellingPrice, setSellingPrice] = useState(34.99);
  const [buyerShippingPaid, setBuyerShippingPaid] = useState(4.5);
  const [cogs, setCogs] = useState(11.25);
  const [shippingLabelCost, setShippingLabelCost] = useState(4.2);
  const [marketplaceFeePct, setMarketplaceFeePct] = useState(6.5);
  const [paymentProcessingPct, setPaymentProcessingPct] = useState(3.0);
  const [offsiteAdFeePct, setOffsiteAdFeePct] = useState(0);
  const [fixedPerOrderFee, setFixedPerOrderFee] = useState(0.45);

  const applyPreset = (p: 'Etsy' | 'eBay' | 'TikTok Shop' | 'Custom') => {
    setPlatform(p);
    if (p === 'Etsy') {
      setMarketplaceFeePct(6.5);
      setPaymentProcessingPct(3.0);
      setFixedPerOrderFee(0.45); // $0.25 payment + $0.20 listing
      setOffsiteAdFeePct(0);
    } else if (p === 'eBay') {
      setMarketplaceFeePct(13.25);
      setPaymentProcessingPct(0);
      setFixedPerOrderFee(0.3);
      setOffsiteAdFeePct(0);
    } else if (p === 'TikTok Shop') {
      setMarketplaceFeePct(6.0);
      setPaymentProcessingPct(0);
      setFixedPerOrderFee(0);
      setOffsiteAdFeePct(0);
    }
  };

  const res = calculateMarketplaceProfit({
    sellingPrice,
    buyerShippingPaid,
    cogs,
    shippingLabelCost,
    marketplaceFeePct,
    paymentProcessingPct,
    offsiteAdFeePct,
    fixedPerOrderFee,
  });

  const handleExport = () => {
    downloadCSV(
      `sellerkit-${platform.toLowerCase().replace(/\s+/g, '-')}-profit-report.csv`,
      ['Metric', 'Amount'],
      [
        ['Marketplace Preset', platform],
        ['Item Selling Price ($)', sellingPrice.toFixed(2)],
        ['Buyer Shipping Paid ($)', buyerShippingPaid.toFixed(2)],
        ['Gross Order Revenue ($)', res.grossRevenue.toFixed(2)],
        ['Product COGS ($)', cogs.toFixed(2)],
        ['Shipping Label Cost ($)', shippingLabelCost.toFixed(2)],
        ['Marketplace Commission ($)', res.marketplaceFee.toFixed(2)],
        ['Payment Processing + Fixed ($)', res.paymentProcessingFee.toFixed(2)],
        ['Offsite / Ad Fee ($)', res.offsiteAdFee.toFixed(2)],
        ['Net Profit ($)', res.netProfit.toFixed(2)],
        ['Net Profit Margin (%)', res.profitMarginPct.toFixed(2)],
        ['Return on Investment ROI (%)', res.roiPct.toFixed(2)],
      ]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Inputs */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2">
            Marketplace Fee Preset
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-slate-100 rounded-lg">
            {(['Etsy', 'eBay', 'TikTok Shop', 'Custom'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => applyPreset(p)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  platform === p
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="mp-price" className="block text-sm font-medium text-slate-700 mb-1">
              Item Selling Price ($)
            </label>
            <input
              id="mp-price"
              type="number"
              step="0.01"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="mp-buyership" className="block text-sm font-medium text-slate-700 mb-1">
              Shipping Charged to Buyer ($)
            </label>
            <input
              id="mp-buyership"
              type="number"
              step="0.01"
              value={buyerShippingPaid}
              onChange={(e) => setBuyerShippingPaid(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="mp-cogs" className="block text-sm font-medium text-slate-700 mb-1">
              Product Cost / COGS ($)
            </label>
            <input
              id="mp-cogs"
              type="number"
              step="0.01"
              value={cogs}
              onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label htmlFor="mp-labelcost" className="block text-sm font-medium text-slate-700 mb-1">
              Actual Shipping Label Cost ($)
            </label>
            <input
              id="mp-labelcost"
              type="number"
              step="0.01"
              value={shippingLabelCost}
              onChange={(e) => setShippingLabelCost(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label htmlFor="mp-ref" className="block text-xs font-medium text-slate-600 mb-1">
              Referral Fee (%)
            </label>
            <input
              id="mp-ref"
              type="number"
              step="0.1"
              value={marketplaceFeePct}
              onChange={(e) => {
                setPlatform('Custom');
                setMarketplaceFeePct(parseFloat(e.target.value) || 0);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="mp-proc" className="block text-xs font-medium text-slate-600 mb-1">
              Processing (%)
            </label>
            <input
              id="mp-proc"
              type="number"
              step="0.1"
              value={paymentProcessingPct}
              onChange={(e) => {
                setPlatform('Custom');
                setPaymentProcessingPct(parseFloat(e.target.value) || 0);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="mp-ad" className="block text-xs font-medium text-slate-600 mb-1">
              Offsite / Ad (%)
            </label>
            <input
              id="mp-ad"
              type="number"
              step="0.1"
              value={offsiteAdFeePct}
              onChange={(e) => setOffsiteAdFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="mp-fixed" className="block text-xs font-medium text-slate-600 mb-1">
              Fixed Fee ($)
            </label>
            <input
              id="mp-fixed"
              type="number"
              step="0.05"
              value={fixedPerOrderFee}
              onChange={(e) => {
                setPlatform('Custom');
                setFixedPerOrderFee(parseFloat(e.target.value) || 0);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* Right: Live Results */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <div className="text-xs font-semibold text-slate-500">
            Estimated Net Profit ({platform})
          </div>
          <div
            className={`text-4xl font-bold tracking-tight mt-1 tabular-nums ${
              res.netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {fmtUSD(res.netProfit)}
          </div>
          <div className="mt-2 flex items-center gap-4 text-sm font-medium tabular-nums">
            <span className={res.profitMarginPct >= 20 ? 'text-emerald-700' : 'text-amber-700'}>
              Margin: {fmtPct(res.profitMarginPct)}
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-700">ROI: {fmtPct(res.roiPct)}</span>
          </div>

          {/* Visual margin progress bar */}
          <div className="mt-4">
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-150 ${
                  res.profitMarginPct >= 25
                    ? 'bg-emerald-500'
                    : res.profitMarginPct > 0
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${Math.min(100, Math.max(0, res.profitMarginPct))}%` }}
              />
            </div>
          </div>
        </div>

        <dl className="divide-y divide-slate-100 text-sm tabular-nums">
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Gross Order Revenue</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(res.grossRevenue)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Product COGS + Label Cost</dt>
            <dd className="font-medium text-slate-800">
              -{fmtUSD(cogs + shippingLabelCost)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Marketplace Referral Fee ({marketplaceFeePct}%)</dt>
            <dd className="font-medium text-slate-800">-{fmtUSD(res.marketplaceFee)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Payment Processing & Fixed Fee</dt>
            <dd className="font-medium text-slate-800">-{fmtUSD(res.paymentProcessingFee)}</dd>
          </div>
          {offsiteAdFeePct > 0 && (
            <div className="py-2.5 flex justify-between">
              <dt className="text-slate-600">Offsite / Ad Attribution ({offsiteAdFeePct}%)</dt>
              <dd className="font-medium text-amber-700">-{fmtUSD(res.offsiteAdFee)}</dd>
            </div>
          )}
          <div className="py-2.5 flex justify-between font-semibold text-slate-900">
            <dt>Total Costs & Fees</dt>
            <dd>-{fmtUSD(res.totalCosts)}</dd>
          </div>
        </dl>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleExport}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download CSV Report
          </button>
          <button
            type="button"
            onClick={() => applyPreset('Etsy')}
            className="px-3.5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Product Bundle & Pack Pricing Calculator
// ---------------------------------------------------------------------------
export function BundlePackPricingTool() {
  const [singlePrice, setSinglePrice] = useState(28);
  const [unitCogs, setUnitCogs] = useState(7.5);
  const [singleShippingCost, setSingleShippingCost] = useState(4.8);
  const [bundlePackagingCost, setBundlePackagingCost] = useState(0.6);
  const [perUnitShippingSavings, setPerUnitShippingSavings] = useState(2.7);
  const [feePct, setFeePct] = useState(10);
  const [pack2DiscountPct, setPack2DiscountPct] = useState(10);
  const [pack3DiscountPct, setPack3DiscountPct] = useState(15);
  const [customPackQty, setCustomPackQty] = useState(5);
  const [customPackDiscountPct, setCustomPackDiscountPct] = useState(20);

  const tiers = calculateBundleComparison({
    singlePrice,
    unitCogs,
    singleShippingCost,
    bundlePackagingCost,
    perUnitShippingSavings,
    feePct,
    pack2DiscountPct,
    pack3DiscountPct,
    customPackQty,
    customPackDiscountPct,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Unit Economics & Pack Discounts</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Single Price ($)</label>
            <input
              type="number"
              step="0.5"
              value={singlePrice}
              onChange={(e) => setSinglePrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Unit COGS ($)</label>
            <input
              type="number"
              step="0.25"
              value={unitCogs}
              onChange={(e) => setUnitCogs(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">1-Unit Ship ($)</label>
            <input
              type="number"
              step="0.25"
              value={singleShippingCost}
              onChange={(e) => setSingleShippingCost(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Ship Saved / Extra Unit ($)
            </label>
            <input
              type="number"
              step="0.25"
              value={perUnitShippingSavings}
              onChange={(e) => setPerUnitShippingSavings(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Multipack Box Cost ($)
            </label>
            <input
              type="number"
              step="0.1"
              value={bundlePackagingCost}
              onChange={(e) => setBundlePackagingCost(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Platform Fee (%)</label>
            <input
              type="number"
              step="0.5"
              value={feePct}
              onChange={(e) => setFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">2-Pack Disc (%)</label>
            <input
              type="number"
              value={pack2DiscountPct}
              onChange={(e) => setPack2DiscountPct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">3-Pack Disc (%)</label>
            <input
              type="number"
              value={pack3DiscountPct}
              onChange={(e) => setPack3DiscountPct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              {customPackQty}-Pack Disc (%)
            </label>
            <input
              type="number"
              value={customPackDiscountPct}
              onChange={(e) => setCustomPackDiscountPct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Multipack Profitability & Customer Savings Comparison
          </h3>
          <button
            type="button"
            onClick={() =>
              downloadCSV(
                'sellerkit-bundle-pricing.csv',
                ['Tier', 'Units', 'Bundle Price', 'Customer Saves', 'COGS', 'Shipping', 'Net Profit', 'Margin %'],
                tiers.map((t) => [
                  t.label,
                  t.units,
                  t.bundlePrice.toFixed(2),
                  t.customerSavings.toFixed(2),
                  t.totalCogs.toFixed(2),
                  t.shippingCost.toFixed(2),
                  t.netProfit.toFixed(2),
                  t.marginPct.toFixed(1),
                ])
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-3">Pack Option</th>
                <th className="py-2.5 px-3 text-right">Bundle Price</th>
                <th className="py-2.5 px-3 text-right">Buyer Saves</th>
                <th className="py-2.5 px-3 text-right">COGS + Ship</th>
                <th className="py-2.5 px-3 text-right">Net Profit</th>
                <th className="py-2.5 pl-3 text-right">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tiers.map((t) => (
                <tr key={t.label} className="hover:bg-slate-50/80">
                  <td className="py-3 pr-3 font-semibold text-slate-900">{t.label}</td>
                  <td className="py-3 px-3 text-right font-medium text-slate-900">
                    {fmtUSD(t.bundlePrice)}
                  </td>
                  <td className="py-3 px-3 text-right text-emerald-700">
                    {t.customerSavings > 0 ? fmtUSD(t.customerSavings) : '—'}
                  </td>
                  <td className="py-3 px-3 text-right text-slate-600">
                    {fmtUSD(t.totalCogs + t.shippingCost)}
                  </td>
                  <td
                    className={`py-3 px-3 text-right font-bold ${
                      t.netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {fmtUSD(t.netProfit)}
                  </td>
                  <td className="py-3 pl-3 text-right font-medium text-slate-700">
                    {fmtPct(t.marginPct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. Return & Refund Loss Calculator
// ---------------------------------------------------------------------------
export function ReturnRefundLossTool() {
  const [monthlyOrders, setMonthlyOrders] = useState(600);
  const [sellingPrice, setSellingPrice] = useState(48);
  const [returnRatePct, setReturnRatePct] = useState(8);
  const [cogs, setCogs] = useState(14);
  const [outboundShipping, setOutboundShipping] = useState(4.8);
  const [returnShippingCost, setReturnShippingCost] = useState(5.2);
  const [restockingFeePct, setRestockingFeePct] = useState(0);
  const [inventoryRecoveryPct, setInventoryRecoveryPct] = useState(65);
  const [platformFeePct, setPlatformFeePct] = useState(3.5);
  const [feesRefundedOnReturn, setFeesRefundedOnReturn] = useState(false);

  const res = calculateReturnRefundLoss({
    monthlyOrders,
    sellingPrice,
    returnRatePct,
    cogs,
    outboundShipping,
    returnShippingCost,
    restockingFeePct,
    inventoryRecoveryPct,
    platformFeePct,
    feesRefundedOnReturn,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Orders</label>
            <input
              type="number"
              value={monthlyOrders}
              onChange={(e) => setMonthlyOrders(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Selling Price ($)</label>
            <input
              type="number"
              step="0.5"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Return Rate (%)</label>
            <input
              type="number"
              step="0.5"
              value={returnRatePct}
              onChange={(e) => setReturnRatePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Unit COGS ($)</label>
            <input
              type="number"
              step="0.5"
              value={cogs}
              onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Outbound Ship ($)</label>
            <input
              type="number"
              step="0.25"
              value={outboundShipping}
              onChange={(e) => setOutboundShipping(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Return Label ($)</label>
            <input
              type="number"
              step="0.25"
              value={returnShippingCost}
              onChange={(e) => setReturnShippingCost(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Inventory Recovery (%)
            </label>
            <input
              type="number"
              value={inventoryRecoveryPct}
              onChange={(e) => setInventoryRecoveryPct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Restocking Fee (%)
            </label>
            <input
              type="number"
              value={restockingFeePct}
              onChange={(e) => setRestockingFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Platform / Card Fee (%)
            </label>
            <input
              type="number"
              step="0.25"
              value={platformFeePct}
              onChange={(e) => setPlatformFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>
        <div className="pt-2">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={feesRefundedOnReturn}
              onChange={(e) => setFeesRefundedOnReturn(e.target.checked)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            Marketplace refunds original referral/transaction fees when order is returned
          </label>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 tabular-nums">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs font-semibold text-slate-500">True Post-Return Net Profit / Mo</div>
          <div
            className={`text-3xl font-bold mt-1 ${
              res.truePostReturnProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {fmtUSD(res.truePostReturnProfit)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Effective Net Margin: {fmtPct(res.effectiveMarginPct)} · Monthly Returns:{' '}
            {res.monthlyReturnCount.toFixed(0)} orders
          </div>
        </div>

        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Profit If 0% Returns</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(res.profitBeforeReturns)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Dead-Weight Loss per Returned Unit</dt>
            <dd className="font-semibold text-rose-600">-{fmtUSD(res.lossPerReturn)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Direct Sunk Cost Burn on Returns</dt>
            <dd className="font-semibold text-rose-600">-{fmtUSD(res.totalMonthlyReturnLoss)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 9. Break-Even ROAS & Ad Spend Calculator
// ---------------------------------------------------------------------------
export function BreakEvenRoasTool() {
  const [sellingPrice, setSellingPrice] = useState(60);
  const [cogs, setCogs] = useState(18);
  const [shippingCost, setShippingCost] = useState(6);
  const [platformFeePct, setPlatformFeePct] = useState(10);
  const [targetNetMarginPct, setTargetNetMarginPct] = useState(15);
  const [conversionRatePct, setConversionRatePct] = useState(2.5);

  const res = calculateBreakEvenRoas({
    sellingPrice,
    cogs,
    shippingCost,
    platformFeePct,
    targetNetMarginPct,
    conversionRatePct,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="roas-price" className="block text-sm font-medium text-slate-700 mb-1">
              Selling Price / AOV ($)
            </label>
            <input
              id="roas-price"
              type="number"
              step="1"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="roas-cogs" className="block text-sm font-medium text-slate-700 mb-1">
              Landed Product COGS ($)
            </label>
            <input
              id="roas-cogs"
              type="number"
              step="0.5"
              value={cogs}
              onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="roas-ship" className="block text-sm font-medium text-slate-700 mb-1">
              Fulfillment & Shipping ($)
            </label>
            <input
              id="roas-ship"
              type="number"
              step="0.5"
              value={shippingCost}
              onChange={(e) => setShippingCost(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="roas-fee" className="block text-sm font-medium text-slate-700 mb-1">
              Platform / Processing Fee (%)
            </label>
            <input
              id="roas-fee"
              type="number"
              step="0.5"
              value={platformFeePct}
              onChange={(e) => setPlatformFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="roas-target" className="block text-sm font-medium text-slate-700 mb-1">
              Desired Net Margin (%)
            </label>
            <input
              id="roas-target"
              type="number"
              step="1"
              value={targetNetMarginPct}
              onChange={(e) => setTargetNetMarginPct(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="roas-cr" className="block text-sm font-medium text-slate-700 mb-1">
              Store Conversion Rate (%)
            </label>
            <input
              id="roas-cr"
              type="number"
              step="0.1"
              value={conversionRatePct}
              onChange={(e) => setConversionRatePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-6 tabular-nums">
        <div className="grid grid-cols-2 gap-6 pb-5 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-slate-500">Break-Even ROAS</div>
            <div className="text-4xl font-bold text-emerald-600 mt-1">
              {res.breakEvenRoas > 0 ? `${res.breakEvenRoas.toFixed(2)}x` : 'N/A'}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Break-Even ACOS: {fmtPct(res.breakEvenAcosPct)}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">
              Target ROAS ({targetNetMarginPct}% Net)
            </div>
            <div className="text-4xl font-bold text-slate-900 mt-1">
              {res.targetRoas > 0 ? `${res.targetRoas.toFixed(2)}x` : 'N/A'}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Max Break-Even CPC: {fmtUSD(res.maxCpc)}
            </div>
          </div>
        </div>

        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Pre-Ad Contribution Margin ($)</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(res.contributionMarginDollars)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Pre-Ad Contribution Margin (%)</dt>
            <dd className="font-semibold text-emerald-700">{fmtPct(res.contributionMarginPct)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Max Allowable CPA (Break-Even)</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(res.maxAdSpendPerOrder)}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Max Cost Per Click @ {conversionRatePct}% CR</dt>
            <dd className="font-semibold text-emerald-700">{fmtUSD(res.maxCpc)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 12. Wholesale / Tiered Bulk Discount Calculator
// ---------------------------------------------------------------------------
export function WholesaleTieredDiscountTool() {
  const [basePrice, setBasePrice] = useState(40);
  const [unitCogs, setUnitCogs] = useState(11);
  const [tiers, setTiers] = useState([
    { label: 'Tier 1 (10–49 units)', qty: 25, discountPct: 15 },
    { label: 'Tier 2 (50–99 units)', qty: 50, discountPct: 25 },
    { label: 'Tier 3 (100–499 units)', qty: 100, discountPct: 35 },
    { label: 'Tier 4 (500+ units)', qty: 500, discountPct: 45 },
  ]);

  const computed = tiers.map((t) => {
    const unitPrice = basePrice * (1 - t.discountPct / 100);
    const unitProfit = unitPrice - unitCogs;
    const marginPct = unitPrice > 0 ? (unitProfit / unitPrice) * 100 : 0;
    const tierRevenue = unitPrice * t.qty;
    const tierProfit = unitProfit * t.qty;
    return { ...t, unitPrice, unitProfit, marginPct, tierRevenue, tierProfit };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Base MSRP ($)</label>
            <input
              type="number"
              value={basePrice}
              onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Unit COGS ($)</label>
            <input
              type="number"
              value={unitCogs}
              onChange={(e) => setUnitCogs(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>
        <div className="space-y-3 pt-2 border-t border-slate-200">
          {tiers.map((t, idx) => (
            <div key={t.label} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-5 text-xs font-semibold text-slate-700">{t.label}</div>
              <div className="col-span-3">
                <input
                  type="number"
                  aria-label={`${t.label} sample quantity`}
                  value={t.qty}
                  onChange={(e) => {
                    const next = [...tiers];
                    next[idx] = { ...t, qty: parseInt(e.target.value, 10) || 1 };
                    setTiers(next);
                  }}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs tabular-nums"
                />
              </div>
              <div className="col-span-4 flex items-center gap-1">
                <input
                  type="number"
                  aria-label={`${t.label} discount percentage`}
                  value={t.discountPct}
                  onChange={(e) => {
                    const next = [...tiers];
                    next[idx] = { ...t, discountPct: parseFloat(e.target.value) || 0 };
                    setTiers(next);
                  }}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs tabular-nums"
                />
                <span className="text-xs text-slate-500">%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">Wholesale Slab Margin Schedule</h3>
          <button
            type="button"
            onClick={() =>
              downloadCSV(
                'sellerkit-wholesale-tiers.csv',
                ['Tier', 'Sample Qty', 'Discount %', 'Unit Price', 'Gross Margin %', 'Order Total', 'Tier Profit'],
                computed.map((c) => [
                  c.label,
                  c.qty,
                  c.discountPct,
                  c.unitPrice.toFixed(2),
                  c.marginPct.toFixed(1),
                  c.tierRevenue.toFixed(2),
                  c.tierProfit.toFixed(2),
                ])
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2 pr-2">Slab</th>
                <th className="py-2 px-2 text-right">Unit Price</th>
                <th className="py-2 px-2 text-right">Margin %</th>
                <th className="py-2 px-2 text-right">Order Total</th>
                <th className="py-2 pl-2 text-right">Slab Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {computed.map((c) => (
                <tr key={c.label}>
                  <td className="py-3 pr-2 font-medium text-slate-900">
                    {c.label} ({c.discountPct}% off)
                  </td>
                  <td className="py-3 px-2 text-right font-semibold">{fmtUSD(c.unitPrice)}</td>
                  <td
                    className={`py-3 px-2 text-right font-medium ${
                      c.marginPct >= 30
                        ? 'text-emerald-700'
                        : c.marginPct > 0
                        ? 'text-amber-700'
                        : 'text-rose-600'
                    }`}
                  >
                    {fmtPct(c.marginPct)}
                  </td>
                  <td className="py-3 px-2 text-right text-slate-700">{fmtUSD(c.tierRevenue)}</td>
                  <td className="py-3 pl-2 text-right font-bold text-emerald-600">
                    {fmtUSD(c.tierProfit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 13. Cart Abandonment Recovery Revenue Estimator
// ---------------------------------------------------------------------------
export function CartAbandonmentRecoveryTool() {
  const [monthlyCarts, setMonthlyCarts] = useState(2500);
  const [abandonmentRatePct, setAbandonmentRatePct] = useState(70);
  const [aov, setAov] = useState(64);
  const [recoveryRatePct, setRecoveryRatePct] = useState(11);
  const [netMarginPct, setNetMarginPct] = useState(42);

  const abandonedCarts = Math.round(monthlyCarts * (abandonmentRatePct / 100));
  const abandonedRevenue = abandonedCarts * aov;
  const recoveredOrders = Math.round(abandonedCarts * (recoveryRatePct / 100));
  const recoveredGrossRevenue = recoveredOrders * aov;
  const recoveredNetProfit = recoveredGrossRevenue * (netMarginPct / 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Monthly Initiated Carts
          </label>
          <input
            type="number"
            value={monthlyCarts}
            onChange={(e) => setMonthlyCarts(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Abandonment Rate (%)
          </label>
          <input
            type="number"
            value={abandonmentRatePct}
            onChange={(e) => setAbandonmentRatePct(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Average Order Value ($)
          </label>
          <input
            type="number"
            value={aov}
            onChange={(e) => setAov(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email/SMS Recovery Rate (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={recoveryRatePct}
            onChange={(e) => setRecoveryRatePct(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Contribution / Net Margin (%)
          </label>
          <input
            type="number"
            value={netMarginPct}
            onChange={(e) => setNetMarginPct(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5 tabular-nums">
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-slate-500">Monthly Revenue Recovered</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {fmtUSD(recoveredGrossRevenue)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {recoveredOrders.toLocaleString()} recovered checkouts / mo
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Monthly Net Profit Lift</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              {fmtUSD(recoveredNetProfit)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Annual Lift: {fmtUSD(recoveredNetProfit * 12)}/yr
            </div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Total Monthly Abandoned Carts</dt>
            <dd className="font-semibold text-slate-900">{abandonedCarts.toLocaleString()} carts</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Gross Revenue Left in Abandoned Carts</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(abandonedRevenue)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Annualized Recovered Gross Sales</dt>
            <dd className="font-semibold text-emerald-700">{fmtUSD(recoveredGrossRevenue * 12)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 14. COD (Cash on Delivery) Remittance & Loss Calculator
// ---------------------------------------------------------------------------
export function CodRemittanceLossTool() {
  const [totalOrders, setTotalOrders] = useState(1000);
  const [orderValue, setOrderValue] = useState(42);
  const [cogs, setCogs] = useState(12);
  const [deliverySuccessPct, setDeliverySuccessPct] = useState(78);
  const [codFeePerOrder, setCodFeePerOrder] = useState(1.2);
  const [forwardShipping, setForwardShipping] = useState(3.5);
  const [rtoReturnShipping, setRtoReturnShipping] = useState(3.0);
  const [settlementDelayDays, setSettlementDelayDays] = useState(10);

  const rtoRatePct = Math.max(0, 100 - deliverySuccessPct);
  const deliveredCount = Math.round(totalOrders * (deliverySuccessPct / 100));
  const rtoCount = totalOrders - deliveredCount;
  const deliveredRevenue = deliveredCount * orderValue;
  const rtoShippingLoss = rtoCount * (forwardShipping + rtoReturnShipping);
  const netCashRemitted =
    deliveredRevenue -
    deliveredCount * (forwardShipping + codFeePerOrder) -
    rtoShippingLoss;
  const netProfitAfterCogs = netCashRemitted - deliveredCount * cogs;
  const workingCapitalLocked = (deliveredRevenue / 30) * settlementDelayDays;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Monthly COD Orders</label>
          <input
            type="number"
            value={totalOrders}
            onChange={(e) => setTotalOrders(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Order Value AOV ($)</label>
          <input
            type="number"
            value={orderValue}
            onChange={(e) => setOrderValue(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Unit COGS ($)</label>
          <input
            type="number"
            value={cogs}
            onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Delivery Success (%) [RTO: {rtoRatePct}%]
          </label>
          <input
            type="number"
            value={deliverySuccessPct}
            onChange={(e) =>
              setDeliverySuccessPct(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Forward Ship ($)</label>
          <input
            type="number"
            step="0.25"
            value={forwardShipping}
            onChange={(e) => setForwardShipping(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">RTO Return Ship ($)</label>
          <input
            type="number"
            step="0.25"
            value={rtoReturnShipping}
            onChange={(e) => setRtoReturnShipping(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            COD Collection Fee ($)
          </label>
          <input
            type="number"
            step="0.1"
            value={codFeePerOrder}
            onChange={(e) => setCodFeePerOrder(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Courier Remittance Delay (Days)
          </label>
          <input
            type="number"
            value={settlementDelayDays}
            onChange={(e) => setSettlementDelayDays(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs font-semibold text-slate-500">True Net Profit After RTO Burn</div>
          <div
            className={`text-3xl font-bold mt-1 ${
              netProfitAfterCogs >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {fmtUSD(netProfitAfterCogs)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Delivered: {deliveredCount} orders · RTO Failed: {rtoCount} orders
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Delivered Gross Cash Collected</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(deliveredRevenue)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">RTO Dead Freight Burn ({rtoCount} orders)</dt>
            <dd className="font-semibold text-rose-600">-{fmtUSD(rtoShippingLoss)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Net Courier Remittance Payout</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(netCashRemitted)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">
              Working Capital Locked ({settlementDelayDays}-day cycle)
            </dt>
            <dd className="font-semibold text-amber-700">{fmtUSD(workingCapitalLocked)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 15. Multi-Currency Price Converter & Psychological Rounding Tool
// ---------------------------------------------------------------------------
export function MultiCurrencyPsychologicalRounderTool() {
  const [baseUsd, setBaseUsd] = useState(39.0);
  const [fxBufferPct, setFxBufferPct] = useState(2.0);
  const [rule, setRule] = useState<'.99' | '.95' | '.00' | 'nearest5'>('.99');

  const currencies = [
    { code: 'EUR', symbol: '€', name: 'Eurozone (EUR)', rate: 0.92 },
    { code: 'GBP', symbol: '£', name: 'United Kingdom (GBP)', rate: 0.79 },
    { code: 'CAD', symbol: 'CA$', name: 'Canada (CAD)', rate: 1.38 },
    { code: 'AUD', symbol: 'A$', name: 'Australia (AUD)', rate: 1.53 },
    { code: 'JPY', symbol: '¥', name: 'Japan (JPY)', rate: 154.0 },
    { code: 'PKR', symbol: 'Rs', name: 'Pakistan (PKR)', rate: 278.5 },
  ];

  const roundPsych = (raw: number, code: string) => {
    if (code === 'JPY' || code === 'PKR') {
      return Math.ceil(raw / 100) * 100 - (rule === '.99' ? 10 : 0);
    }
    if (rule === '.99') return Math.floor(raw) + 0.99;
    if (rule === '.95') return Math.floor(raw) + 0.95;
    if (rule === '.00') return Math.ceil(raw);
    return Math.ceil(raw / 5) * 5;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Base Product Price (USD $)
          </label>
          <input
            type="number"
            step="0.5"
            value={baseUsd}
            onChange={(e) => setBaseUsd(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            FX Conversion Spread Buffer (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={fxBufferPct}
            onChange={(e) => setFxBufferPct(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2">
            Psychological Ending Rule
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: '.99', label: 'Charm (.99)' },
              { id: '.95', label: 'Boutique (.95)' },
              { id: '.00', label: 'Clean Whole (.00)' },
              { id: 'nearest5', label: 'Nearest 5 / 100' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRule(opt.id as typeof rule)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  rule === opt.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900 mb-4">
          Localized International Price Book
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2 pr-3">Market</th>
                <th className="py-2 px-3 text-right">FX Rate</th>
                <th className="py-2 px-3 text-right">Raw Converted</th>
                <th className="py-2 px-3 text-right">Psychological Price</th>
                <th className="py-2 pl-3 text-right">Rounding Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currencies.map((c) => {
                const raw = baseUsd * c.rate * (1 + fxBufferPct / 100);
                const psych = roundPsych(raw, c.code);
                const deltaPct = raw > 0 ? ((psych - raw) / raw) * 100 : 0;
                const decimals = c.code === 'JPY' || c.code === 'PKR' ? 0 : 2;
                return (
                  <tr key={c.code}>
                    <td className="py-3 pr-3 font-medium text-slate-900">{c.name}</td>
                    <td className="py-3 px-3 text-right text-slate-500">{c.rate}</td>
                    <td className="py-3 px-3 text-right text-slate-600">
                      {c.symbol}
                      {raw.toFixed(decimals)}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-emerald-600">
                      {c.symbol}
                      {psych.toFixed(decimals)}
                    </td>
                    <td className="py-3 pl-3 text-right text-xs font-medium text-slate-600">
                      {deltaPct >= 0 ? '+' : ''}
                      {deltaPct.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 16. Marketplace Fee Comparison Calculator
// ---------------------------------------------------------------------------
export function MarketplaceFeeComparisonTool() {
  const [price, setPrice] = useState(45);
  const [buyerShipping, setBuyerShipping] = useState(0);
  const [cogs, setCogs] = useState(12);
  const [shippingCost, setShippingCost] = useState(4.8);

  const channels = [
    { name: 'Amazon (FBM/Referral)', feePct: 15.0, fixedFee: 0 },
    { name: 'eBay Managed Payments', feePct: 13.25, fixedFee: 0.3 },
    { name: 'Etsy Marketplace', feePct: 9.5, fixedFee: 0.45 },
    { name: 'TikTok Shop US', feePct: 6.0, fixedFee: 0 },
    { name: 'Shopify Basic (DTC)', feePct: 2.9, fixedFee: 0.3 },
  ];

  const gross = price + buyerShipping;
  const rows = channels.map((ch) => {
    const fees = gross * (ch.feePct / 100) + ch.fixedFee;
    const netPayout = gross - fees;
    const netProfit = netPayout - cogs - shippingCost;
    const marginPct = gross > 0 ? (netProfit / gross) * 100 : 0;
    return { ...ch, fees, netPayout, netProfit, marginPct };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Selling Price ($)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Shipping Charged to Buyer ($)
          </label>
          <input
            type="number"
            value={buyerShipping}
            onChange={(e) => setBuyerShipping(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product COGS ($)</label>
          <input
            type="number"
            value={cogs}
            onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Outbound Label Cost ($)
          </label>
          <input
            type="number"
            value={shippingCost}
            onChange={(e) => setShippingCost(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-slate-900">
            Side-by-Side Channel Fee & Margin Comparison
          </h3>
          <button
            type="button"
            onClick={() =>
              downloadCSV(
                'sellerkit-channel-fee-comparison.csv',
                ['Channel', 'Fee Structure', 'Total Fees ($)', 'Net Payout ($)', 'Net Profit ($)', 'Net Margin %'],
                rows.map((r) => [
                  r.name,
                  `${r.feePct}% + $${r.fixedFee.toFixed(2)}`,
                  r.fees.toFixed(2),
                  r.netPayout.toFixed(2),
                  r.netProfit.toFixed(2),
                  r.marginPct.toFixed(1),
                ])
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-3">Channel</th>
                <th className="py-2.5 px-2 text-right">Fee Rate</th>
                <th className="py-2.5 px-2 text-right">Channel Fees</th>
                <th className="py-2.5 px-2 text-right">Net Payout</th>
                <th className="py-2.5 px-2 text-right">Net Profit</th>
                <th className="py-2.5 pl-2 text-right">Net Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.name}>
                  <td className="py-3 pr-3 font-semibold text-slate-900">{r.name}</td>
                  <td className="py-3 px-2 text-right text-xs text-slate-500">
                    {r.feePct}%{r.fixedFee > 0 ? ` + $${r.fixedFee.toFixed(2)}` : ''}
                  </td>
                  <td className="py-3 px-2 text-right text-rose-600">-{fmtUSD(r.fees)}</td>
                  <td className="py-3 px-2 text-right font-medium text-slate-800">
                    {fmtUSD(r.netPayout)}
                  </td>
                  <td className="py-3 px-2 text-right font-bold text-emerald-600">
                    {fmtUSD(r.netProfit)}
                  </td>
                  <td className="py-3 pl-2 text-right font-semibold text-slate-700">
                    {fmtPct(r.marginPct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 24. Sale Discount & Strike-Through Price Calculator
// ---------------------------------------------------------------------------
export function SaleDiscountStrikethroughTool() {
  const [compareAtPrice, setCompareAtPrice] = useState(59.99);
  const [discountPct, setDiscountPct] = useState(25);
  const [cogs, setCogs] = useState(14.5);
  const [copiedBadge, setCopiedBadge] = useState('');

  const savingsDollars = compareAtPrice * (discountPct / 100);
  const salePrice = Math.max(0, compareAtPrice - savingsDollars);
  const postSaleProfit = salePrice - cogs;
  const postSaleMarginPct = salePrice > 0 ? (postSaleProfit / salePrice) * 100 : 0;

  const badges = [
    `SAVE ${discountPct.toFixed(0)}%`,
    `${discountPct.toFixed(0)}% OFF — SAVE ${fmtUSD(savingsDollars)}`,
    `NOW ${fmtUSD(salePrice)} (WAS ${fmtUSD(compareAtPrice)})`,
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Original / Compare-At Price ($)
          </label>
          <input
            type="number"
            step="0.5"
            value={compareAtPrice}
            onChange={(e) => setCompareAtPrice(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Promotional Discount (%)
          </label>
          <input
            type="number"
            step="1"
            value={discountPct}
            onChange={(e) => setDiscountPct(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Unit Product COGS ($)
          </label>
          <input
            type="number"
            step="0.5"
            value={cogs}
            onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5 tabular-nums">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="text-xs font-semibold text-slate-500">Live Storefront Price Display</div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900">{fmtUSD(salePrice)}</span>
            <span className="text-lg text-slate-400 line-through">{fmtUSD(compareAtPrice)}</span>
            <span className="text-xs font-bold text-emerald-700">
              SAVE {discountPct.toFixed(0)}% ({fmtUSD(savingsDollars)})
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-600">
            Post-Sale Gross Profit: <strong>{fmtUSD(postSaleProfit)}</strong> (
            {fmtPct(postSaleMarginPct)} margin)
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            One-Click Promotional Copy Snippets
          </div>
          {badges.map((b) => (
            <div
              key={b}
              className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
            >
              <span>{b}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(b);
                  setCopiedBadge(b);
                  setTimeout(() => setCopiedBadge(''), 1500);
                }}
                className="inline-flex items-center gap-1 text-emerald-700 font-sans font-semibold hover:text-emerald-800 cursor-pointer"
              >
                {copiedBadge === b ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedBadge === b ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 25. Customer Lifetime Value (LTV) & Repeat Purchase Calculator
// ---------------------------------------------------------------------------
export function CustomerLtvRepeatTool() {
  const [aov, setAov] = useState(58);
  const [grossMarginPct, setGrossMarginPct] = useState(65);
  const [ordersPerYear, setOrdersPerYear] = useState(2.5);
  const [lifespanYears, setLifespanYears] = useState(2.0);
  const [currentCac, setCurrentCac] = useState(32);

  const totalOrders = ordersPerYear * lifespanYears;
  const grossLtv = aov * totalOrders;
  const profitLtv = grossLtv * (grossMarginPct / 100);
  const targetMaxCac3to1 = profitLtv / 3;
  const ltvToCacRatio = currentCac > 0 ? profitLtv / currentCac : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Average Order Value ($)
          </label>
          <input
            type="number"
            value={aov}
            onChange={(e) => setAov(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Gross Margin (%)</label>
          <input
            type="number"
            value={grossMarginPct}
            onChange={(e) => setGrossMarginPct(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Purchase Freq (Orders/Yr)
          </label>
          <input
            type="number"
            step="0.2"
            value={ordersPerYear}
            onChange={(e) => setOrdersPerYear(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Customer Lifespan (Years)
          </label>
          <input
            type="number"
            step="0.5"
            value={lifespanYears}
            onChange={(e) => setLifespanYears(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Current Customer Acquisition Cost / CAC ($)
          </label>
          <input
            type="number"
            value={currentCac}
            onChange={(e) => setCurrentCac(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-slate-500">Gross Profit LTV</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">{fmtUSD(profitLtv)}</div>
            <div className="text-xs text-slate-500 mt-1">Revenue LTV: {fmtUSD(grossLtv)}</div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Target Max CAC (3:1 Ratio)</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">{fmtUSD(targetMaxCac3to1)}</div>
            <div className="text-xs text-slate-500 mt-1">
              Your LTV:CAC = {ltvToCacRatio.toFixed(1)} : 1
            </div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Total Lifetime Orders per Customer</dt>
            <dd className="font-semibold text-slate-900">{totalOrders.toFixed(1)} orders</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">First-Order Gross Profit</dt>
            <dd className="font-semibold text-slate-900">
              {fmtUSD(aov * (grossMarginPct / 100))}
            </dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Lifetime Net Contribution After CAC</dt>
            <dd className="font-semibold text-emerald-700">{fmtUSD(profitLtv - currentCac)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 28. Dropshipping / Print-on-Demand Net Margin Calculator
// ---------------------------------------------------------------------------
export function DropshippingPodMarginTool() {
  const [retailPrice, setRetailPrice] = useState(44.99);
  const [buyerShipping, setBuyerShipping] = useState(4.99);
  const [blankCost, setBlankCost] = useState(14.5);
  const [printFee, setPrintFee] = useState(4.25);
  const [supplierShipping, setSupplierShipping] = useState(5.5);
  const [platformFeePct, setPlatformFeePct] = useState(6.5);
  const [adSpendPerOrder, setAdSpendPerOrder] = useState(9.0);

  const grossRevenue = retailPrice + buyerShipping;
  const platformFee = grossRevenue * (platformFeePct / 100);
  const preAdProfit = grossRevenue - blankCost - printFee - supplierShipping - platformFee;
  const netProfit = preAdProfit - adSpendPerOrder;
  const netMarginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Retail Price ($)</label>
          <input
            type="number"
            step="0.5"
            value={retailPrice}
            onChange={(e) => setRetailPrice(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Shipping Charged ($)
          </label>
          <input
            type="number"
            step="0.5"
            value={buyerShipping}
            onChange={(e) => setBuyerShipping(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Base Blank / Supplier Cost ($)
          </label>
          <input
            type="number"
            step="0.5"
            value={blankCost}
            onChange={(e) => setBlankCost(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Extra Print / Branding Fee ($)
          </label>
          <input
            type="number"
            step="0.25"
            value={printFee}
            onChange={(e) => setPrintFee(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Supplier Shipping Fee ($)
          </label>
          <input
            type="number"
            step="0.25"
            value={supplierShipping}
            onChange={(e) => setSupplierShipping(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Platform Fee (%)</label>
          <input
            type="number"
            step="0.5"
            value={platformFeePct}
            onChange={(e) => setPlatformFeePct(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Ad Spend / CPA per Order ($)
          </label>
          <input
            type="number"
            step="0.5"
            value={adSpendPerOrder}
            onChange={(e) => setAdSpendPerOrder(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs font-semibold text-slate-500">Net Profit per Order</div>
          <div
            className={`text-3xl font-bold mt-1 ${
              netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {fmtUSD(netProfit)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Net Margin: {fmtPct(netMarginPct)} · Break-Even Ad Spend: {fmtUSD(preAdProfit)}
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Gross Customer Payment</dt>
            <dd className="font-semibold text-slate-900">{fmtUSD(grossRevenue)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Total POD / Supplier Production + Ship</dt>
            <dd className="text-slate-800">
              -{fmtUSD(blankCost + printFee + supplierShipping)}
            </dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Pre-Ad Contribution Margin (Max CPA)</dt>
            <dd className="font-semibold text-emerald-700">{fmtUSD(preAdProfit)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 30. Monthly Store P&L (Profit & Loss) Summary Builder
// ---------------------------------------------------------------------------
export function MonthlyStorePnlBuilderTool() {
  const [grossSales, setGrossSales] = useState(85000);
  const [discountsRefunds, setDiscountsRefunds] = useState(5200);
  const [cogs, setCogs] = useState(22400);
  const [shippingFulfillment, setShippingFulfillment] = useState(8900);
  const [adSpend, setAdSpend] = useState(16500);
  const [softwareApps, setSoftwareApps] = useState(850);
  const [payrollVa, setPayrollVa] = useState(4800);
  const [otherExpenses, setOtherExpenses] = useState(1200);

  const netSales = Math.max(0, grossSales - discountsRefunds);
  const totalCostOfSales = cogs + shippingFulfillment;
  const grossProfit = netSales - totalCostOfSales;
  const grossMarginPct = netSales > 0 ? (grossProfit / netSales) * 100 : 0;
  const totalOpex = adSpend + softwareApps + payrollVa + otherExpenses;
  const netProfit = grossProfit - totalOpex;
  const netMarginPct = netSales > 0 ? (netProfit / netSales) * 100 : 0;

  const pctOfNet = (val: number) => (netSales > 0 ? `${((val / netSales) * 100).toFixed(1)}%` : '0.0%');

  const exportPnlCsv = () => {
    downloadCSV(
      'sellerkit-monthly-store-pnl.csv',
      ['Line Item', 'Amount ($)', '% of Net Sales'],
      [
        ['Gross Sales', grossSales.toFixed(2), pctOfNet(grossSales)],
        ['Discounts & Refunds', (-discountsRefunds).toFixed(2), pctOfNet(discountsRefunds)],
        ['Net Sales Revenue', netSales.toFixed(2), '100.0%'],
        ['Landed Product COGS', (-cogs).toFixed(2), pctOfNet(cogs)],
        ['Shipping & Fulfillment', (-shippingFulfillment).toFixed(2), pctOfNet(shippingFulfillment)],
        ['Gross Profit', grossProfit.toFixed(2), fmtPct(grossMarginPct)],
        ['Advertising & Marketing', (-adSpend).toFixed(2), pctOfNet(adSpend)],
        ['Software & SaaS Apps', (-softwareApps).toFixed(2), pctOfNet(softwareApps)],
        ['Payroll, Contractors & VAs', (-payrollVa).toFixed(2), pctOfNet(payrollVa)],
        ['Other Operating Overhead', (-otherExpenses).toFixed(2), pctOfNet(otherExpenses)],
        ['Total Operating Expenses', (-totalOpex).toFixed(2), pctOfNet(totalOpex)],
        ['Net Profit / EBITDA', netProfit.toFixed(2), fmtPct(netMarginPct)],
      ]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Gross Sales ($)</label>
          <input
            type="number"
            value={grossSales}
            onChange={(e) => setGrossSales(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Discounts & Refunds ($)
          </label>
          <input
            type="number"
            value={discountsRefunds}
            onChange={(e) => setDiscountsRefunds(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Product COGS ($)</label>
          <input
            type="number"
            value={cogs}
            onChange={(e) => setCogs(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Shipping & 3PL ($)
          </label>
          <input
            type="number"
            value={shippingFulfillment}
            onChange={(e) => setShippingFulfillment(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Ad Spend / Marketing ($)
          </label>
          <input
            type="number"
            value={adSpend}
            onChange={(e) => setAdSpend(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Software & Apps ($)
          </label>
          <input
            type="number"
            value={softwareApps}
            onChange={(e) => setSoftwareApps(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Payroll & VAs ($)</label>
          <input
            type="number"
            value={payrollVa}
            onChange={(e) => setPayrollVa(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Other Overhead ($)</label>
          <input
            type="number"
            value={otherExpenses}
            onChange={(e) => setOtherExpenses(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Monthly Net Income (EBITDA)</div>
            <div
              className={`text-3xl font-bold mt-1 ${
                netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {fmtUSD(netProfit)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Net Profit Margin: {fmtPct(netMarginPct)} · Gross Margin: {fmtPct(grossMarginPct)}
            </div>
          </div>
          <button
            type="button"
            onClick={exportPnlCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export P&L CSV
          </button>
        </div>

        <table className="w-full text-sm">
          <tbody className="divide-y divide-slate-100">
            <tr className="font-semibold text-slate-900">
              <td className="py-2">Net Sales Revenue</td>
              <td className="py-2 text-right">{fmtUSD(netSales)}</td>
              <td className="py-2 text-right text-xs text-slate-500">100.0%</td>
            </tr>
            <tr>
              <td className="py-2 text-slate-600">Total Cost of Goods & Fulfillment</td>
              <td className="py-2 text-right text-slate-800">-{fmtUSD(totalCostOfSales)}</td>
              <td className="py-2 text-right text-xs text-slate-500">{pctOfNet(totalCostOfSales)}</td>
            </tr>
            <tr className="font-semibold text-slate-900 bg-slate-50/70">
              <td className="py-2 px-2">Gross Profit</td>
              <td className="py-2 text-right">{fmtUSD(grossProfit)}</td>
              <td className="py-2 pr-2 text-right text-xs text-emerald-700">
                {fmtPct(grossMarginPct)}
              </td>
            </tr>
            <tr>
              <td className="py-2 text-slate-600">Paid Ads & Marketing</td>
              <td className="py-2 text-right text-slate-800">-{fmtUSD(adSpend)}</td>
              <td className="py-2 text-right text-xs text-slate-500">{pctOfNet(adSpend)}</td>
            </tr>
            <tr>
              <td className="py-2 text-slate-600">Apps, Payroll & Overhead</td>
              <td className="py-2 text-right text-slate-800">
                -{fmtUSD(softwareApps + payrollVa + otherExpenses)}
              </td>
              <td className="py-2 text-right text-xs text-slate-500">
                {pctOfNet(softwareApps + payrollVa + otherExpenses)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
