import { GuideDefinition } from '../types/sellerkit';

export const GUIDES_CATALOG: GuideDefinition[] = [
  {
    slug: 'break-even-roas-formula',
    title: 'Break-Even ROAS & Max CPC Formula Guide for E-Commerce Sellers',
    subtitle:
      'How to calculate exact Contribution Margin, Break-Even ROAS, Target ROAS, and Maximum Cost-Per-Click across Meta, TikTok, Google Shopping, and Amazon PPC.',
    category: 'Profit & Pricing',
    readTime: '6 min reference',
    quickSummary:
      'Break-Even ROAS (Return on Ad Spend) is the exact ad efficiency multiplier where your advertising cost per order equals your pre-ad unit contribution margin. It is calculated as Selling Price ÷ Contribution Margin ($), or equivalently 1 ÷ Contribution Margin (%). Any campaign running above your Break-Even ROAS generates positive net contribution profit.',
    keyFormulas: [
      {
        label: 'Contribution Margin ($)',
        equation: 'CM ($) = Selling Price − Landed COGS − Shipping Cost − Platform/Payment Fees',
        note: 'The exact dollar pool available per order to pay for customer acquisition and net profit.',
      },
      {
        label: 'Break-Even ROAS (x)',
        equation: 'Break-Even ROAS = Selling Price ÷ Contribution Margin ($)',
        note: 'Reciprocal of Contribution Margin %. A 50% margin equals a 2.00x Break-Even ROAS.',
      },
      {
        label: 'Target ROAS for Desired Net Margin',
        equation: 'Target ROAS = Selling Price ÷ [Contribution Margin ($) − Target Net Profit ($)]',
        note: 'Ensures you retain your desired bottom-line profit margin after paying for ads.',
      },
      {
        label: 'Max Break-Even CPC ($)',
        equation: 'Max CPC = Contribution Margin ($) × Store Conversion Rate (%)',
        note: 'The maximum bid you can pay per click without losing money on first-order attribution.',
      },
    ],
    comparisonTable: {
      caption: 'Contribution Margin % to Break-Even ROAS & Break-Even ACOS Reference Table',
      headers: [
        'Pre-Ad Contribution Margin %',
        'Break-Even ROAS (Multiplier)',
        'Break-Even ACOS % (Amazon PPC)',
        'Max CPA on $60 AOV',
        'Max CPC @ 2.5% Conv Rate',
      ],
      rows: [
        ['20% Margin', '5.00x ROAS', '20.0% ACOS', '$12.00', '$0.30'],
        ['25% Margin', '4.00x ROAS', '25.0% ACOS', '$15.00', '$0.38'],
        ['33.3% Margin', '3.00x ROAS', '33.3% ACOS', '$20.00', '$0.50'],
        ['40% Margin', '2.50x ROAS', '40.0% ACOS', '$24.00', '$0.60'],
        ['50% Margin', '2.00x ROAS', '50.0% ACOS', '$30.00', '$0.75'],
        ['60% Margin', '1.67x ROAS', '60.0% ACOS', '$36.00', '$0.90'],
        ['70% Margin', '1.43x ROAS', '70.0% ACOS', '$42.00', '$1.05'],
      ],
    },
    sections: [
      {
        heading: '1. Why Generic "3.0x ROAS" Benchmarks Mislead Sellers',
        body: 'Media buyers frequently cite 3.0x ROAS as a universal benchmark, but ROAS has zero meaning without knowing unit contribution margin. A reseller with a 22% pre-ad margin needs a 4.55x ROAS just to break even, whereas a private-label supplement brand with a 72% pre-ad margin breaks even at 1.39x ROAS and prints profit at 2.2x.',
      },
      {
        heading: '2. Step-by-Step Worked Example ($60 AOV Store)',
        body: 'Suppose you sell an insulated hydration bottle for $60.00. Your landed product COGS is $16.00, outbound 3PL shipping is $6.20, and Shopify Payments takes 3.0% ($1.80). Your variable non-ad costs total $24.00, leaving $36.00 in Contribution Margin (60.0%). Dividing $60.00 by $36.00 yields a 1.67x Break-Even ROAS.',
        formula: 'Break-Even ROAS = $60.00 ÷ ($60.00 − $16.00 − $6.20 − $1.80) = $60.00 ÷ $36.00 = 1.67x',
      },
      {
        heading: '3. Lowering Break-Even ROAS via Multipack Bundles',
        body: 'Because outbound shipping cost scales sub-linearly when shipping 2 or 3 items in the same parcel, raising Average Order Value (AOV) with bundles increases your Contribution Margin % and drops your Break-Even ROAS threshold—allowing you to outbid single-unit competitors in ad auctions.',
      },
    ],
    faqs: [
      {
        question: 'How does Break-Even ROAS relate to Amazon Advertising ACOS?',
        answer:
          'ACOS is simply `Ad Spend ÷ Ad Revenue`, which is `1 ÷ ROAS`. Therefore, your Break-Even ACOS % is identical to your pre-ad Contribution Margin %.',
      },
      {
        question: 'Should I calculate ROAS inclusive or exclusive of sales tax / VAT?',
        answer:
          'Always calculate unit economics exclusive of collected sales tax or VAT, because tax is remitted to the government and is not seller revenue.',
      },
    ],
    relatedToolSlugs: [
      'break-even-roas-calculator',
      'marketplace-profit-calculator',
      'customer-ltv-repeat-calculator',
      'bundle-pack-pricing-calculator',
    ],
  },
  {
    slug: 'dimensional-weight-dim-guide',
    title: 'Dimensional Weight (DIM) Formula & Carrier Divisors Guide (139 vs 166 vs 5000)',
    subtitle:
      'Complete reference to volumetric shipping weight calculations across UPS, FedEx, USPS, DHL Express, and Amazon FBA fulfillment.',
    category: 'Shipping & Labels',
    readTime: '5 min reference',
    quickSummary:
      'Carriers calculate Dimensional (DIM) Weight by multiplying package Length × Width × Height and dividing by a volumetric divisor (139 for UPS/FedEx commercial, 166 for USPS Ground/Priority over 1 cu ft, and 5000 for metric cm/kg). You are always billed for whichever is higher: Actual Scale Weight or DIM Weight.',
    keyFormulas: [
      {
        label: 'Domestic Imperial DIM Weight (lbs)',
        equation: 'DIM Weight (lbs) = ⌈(Length in × Width in × Height in) ÷ Carrier Divisor (139 or 166)⌉',
        note: 'UPS and FedEx use 139 for daily commercial rates; USPS uses 166 for parcels exceeding 1,728 cubic inches.',
      },
      {
        label: 'International Metric DIM Weight (kg)',
        equation: 'DIM Weight (kg) = (Length cm × Width cm × Height cm) ÷ 5,000',
        note: 'Standard DHL Express, FedEx International, and air freight volumetric formula in centimeters.',
      },
      {
        label: 'Billable Shipping Weight',
        equation: 'Billable Weight = max(Actual Scale Weight, Dimensional Weight)',
        note: 'Reducing carton height by even 2 inches on light items directly cuts billable weight.',
      },
    ],
    comparisonTable: {
      caption: 'Carrier Dimensional Divisors & Thresholds Comparison (2026)',
      headers: [
        'Carrier / Service',
        'Imperial Divisor (in³/lb)',
        'Metric Divisor (cm³/kg)',
        'DIM Activation Threshold',
        'Sample 18"×14"×12" Box (3,024 in³)',
      ],
      rows: [
        ['UPS Ground & Air (Daily)', '139', '5,000', 'All package sizes', '22 lbs Billable DIM'],
        ['FedEx Ground & Express', '139', '5,000', 'All package sizes', '22 lbs Billable DIM'],
        ['Amazon FBA Fulfillment Size', '139', '5,000', 'Large Standard & Oversize', '21.8 lbs DIM'],
        ['USPS Priority & Ground Advantage', '166', '6,000', 'Over 1,728 in³ (1 cu ft)', '19 lbs Billable DIM'],
        ['DHL Express International', '139', '5,000', 'All international parcels', '22 lbs Billable DIM'],
      ],
    },
    sections: [
      {
        heading: '1. Why the 1,728 Cubic Inch (1 Cubic Foot) Threshold Matters for USPS',
        body: 'USPS exempts packages at or below 1,728 cubic inches (for example, a 12" × 12" × 12" cube or a 16" × 12" × 9" carton) from dimensional weight surcharges. Keeping your outer carton volume at or under 1,728 in³ can save $4.00–$11.00 per shipment on lightweight bulky goods.',
      },
      {
        heading: '2. Laser Scanners Measure the Widest Bulge of Your Carton',
        body: 'Automated carrier sortation tunnels use overhead 3D laser dimensioners that measure the outermost bulge of a box. If an overstuffed carton bulges by 0.6 inches in the middle, the laser rounds that dimension up to the next full inch.',
      },
    ],
    faqs: [
      {
        question: 'Do poly mailers trigger dimensional weight pricing?',
        answer:
          'Soft poly mailers under 1 cubic foot are generally billed by actual weight (or USPS Cubic tier), making them the best cost-saving upgrade for non-fragile apparel and soft goods.',
      },
      {
        question: 'How does Amazon FBA use dimensional weight?',
        answer:
          'Amazon FBA uses the 139 dimensional divisor on packaged item volume to determine FBA fulfillment weight tiers for Large Standard-Size and Oversize products.',
      },
    ],
    relatedToolSlugs: [
      'shipping-box-dim-calculator',
      'pallet-carton-fit-estimator',
      'thermal-label-cropper',
      'bundle-pack-pricing-calculator',
    ],
  },
  {
    slug: 'safety-stock-and-eoq-guide',
    title: 'Safety Stock, Reorder Point (ROP) & Economic Order Quantity (EOQ) Guide',
    subtitle:
      'Formulas and worked inventory examples to eliminate stockouts while minimizing warehouse carrying costs.',
    category: 'Catalog & CSV',
    readTime: '6 min reference',
    quickSummary:
      'Inventory optimization balances two opposing risks: running out of stock (losing daily revenue and marketplace keyword rank) versus over-ordering (locking cash in slow warehouse inventory). Safety Stock and Reorder Point tell you WHEN to reorder, while Economic Order Quantity (EOQ) tells you HOW MUCH to order.',
    keyFormulas: [
      {
        label: 'Safety Stock (Max-Average Method)',
        equation: 'Safety Stock = (Max Daily Sales × Max Lead Time) − (Avg Daily Sales × Avg Lead Time)',
        note: 'Protects against simultaneous demand surges and supplier shipping delays.',
      },
      {
        label: 'Reorder Point (ROP in Units)',
        equation: 'Reorder Point = (Avg Daily Sales × Avg Lead Time) + Safety Stock',
        note: 'Trigger your supplier Purchase Order the moment available stock hits this unit count.',
      },
      {
        label: 'Wilson Economic Order Quantity (EOQ)',
        equation: 'EOQ = √[(2 × Annual Demand × Order Setup Cost) ÷ Annual Holding Cost per Unit]',
        note: 'Minimizes the sum of annual PO setup costs and annual storage carrying fees.',
      },
    ],
    comparisonTable: {
      caption: 'Inventory Buffer Strategy by Lead Time & Demand Volatility',
      headers: [
        'Supply Chain Profile',
        'Typical Avg Lead Time',
        'Max Lead Time',
        'Recommended Safety Buffer',
        'Reorder Frequency',
      ],
      rows: [
        ['Domestic Wholesale / US 3PL', '7 days', '12 days', '7–10 days of cover', 'Every 21–30 days'],
        ['Nearshore Air Freight', '14 days', '21 days', '12–16 days of cover', 'Every 30–45 days'],
        ['Overseas Ocean LCL + FBA Check-In', '45 days', '65 days', '25–35 days of cover', 'Every 60–90 days'],
        ['Seasonal Q4 Hero SKU', '50 days', '75 days', '35–45 days of cover', 'Pre-staged 60 days early'],
      ],
    },
    sections: [
      {
        heading: '1. Counting True End-to-End Lead Time',
        body: 'Many sellers mistakenly use only their factory production time (e.g., 20 days) as Lead Time. In reality, true Lead Time equals Factory Production (20d) + Port Drayage & Ocean Transit (22d) + Customs & FBA Receiving Check-In (12d) = 54 days total.',
      },
      {
        heading: '2. Worked EOQ + ROP Integration Example',
        body: 'If you sell 20 units/day (7,300/year) with a 30-day average lead time and 260 units of Safety Stock, your Reorder Point is (20 × 30) + 260 = 860 units. Whenever stock drops to 860 units, you place an EOQ order for your optimal batch size.',
      },
    ],
    faqs: [
      {
        question: 'What happens if I reorder below my Reorder Point?',
        answer:
          'Your remaining stock will dip into your Safety Stock buffer during normal transit—and if the shipment is delayed by even a few days, you will stock out before the container checks in.',
      },
      {
        question: 'How do I handle Amazon FBA capacity limits with EOQ?',
        answer:
          'Ship your full EOQ batch from your manufacturer to a low-cost domestic 3PL or AWD (Amazon Warehousing & Distribution), and drip-feed 30-day replenishments into FBA.',
      },
    ],
    relatedToolSlugs: [
      'safety-stock-reorder-point',
      'eoq-calculator',
      'pallet-carton-fit-estimator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    slug: 'marketplace-fees-comparison',
    title: '2026 Marketplace Fees Comparison: Amazon vs Etsy vs eBay vs TikTok Shop vs Shopify',
    subtitle:
      'Side-by-side breakdown of referral commissions, payment processing rates, fixed per-order fees, and hidden ad charges.',
    category: 'Profit & Pricing',
    readTime: '7 min reference',
    quickSummary:
      'Selling a $40 product across different channels results in dramatically different net payouts: Amazon charges a ~15% referral fee, eBay charges ~13.25% + $0.30, Etsy combines a 6.5% transaction fee with ~3% + $0.25 processing and $0.20 listing renewal, TikTok Shop charges ~6%, and Shopify charges 2.9% + $0.30 payment processing.',
    keyFormulas: [
      {
        label: 'Total Channel Take Rate (%)',
        equation: 'Effective Take Rate % = [(Referral Fee + Payment Fee + Fixed Fee) ÷ Gross Order Value] × 100',
        note: 'Compare channels using Effective Take Rate % on your actual AOV.',
      },
      {
        label: 'Channel Net Payout ($)',
        equation: 'Net Payout = (Item Price + Buyer Shipping) − Total Channel Fees',
        note: 'Must cover your landed COGS, shipping label, and customer acquisition ads.',
      },
    ],
    comparisonTable: {
      caption: 'Marketplace & Platform Fee Structure Comparison (US Standard Rates)',
      headers: [
        'Channel',
        'Referral / Transaction Fee',
        'Payment Processing Fee',
        'Fixed Per-Order / Listing Fee',
        'Total Fee on $50 Order',
      ],
      rows: [
        ['Amazon Seller (FBM/FBA)', '15.0% (most categories)', 'Included in Referral Fee', '$0.99 Individual or $39.99/mo Pro', '$7.50 (15.0%)'],
        ['eBay Managed Payments', '13.25% (most categories)', 'Included in Final Value Fee', '$0.30–$0.40 per order', '$6.93 (13.9%)'],
        ['Etsy Marketplace', '6.5% (item + shipping)', '3.0% + $0.25 (US Payments)', '$0.20 auto-renew listing fee', '$5.20 (10.4%)'],
        ['TikTok Shop US', '6.0% standard referral', 'Included in Referral Fee', '20% of referral fee refund admin on returns', '$3.00 (6.0%)'],
        ['Shopify Basic (DTC)', '0% (with Shopify Payments)', '2.9% + $0.30 online card', '$39/month platform subscription', '$1.75 (3.5%)'],
      ],
    },
    sections: [
      {
        heading: '1. Built-In Marketplace Traffic vs DTC Acquisition Cost',
        body: 'While Amazon (15%) and eBay (13.25%) charge higher transaction commissions than Shopify (2.9% + $0.30), marketplace fees include high-intent organic search traffic. On Shopify, you save ~11.5% in commission but must invest 15%–30% of revenue into Meta/Google Ads, SEO, or creator affiliates.',
      },
      {
        heading: '2. Watching Out for Etsy Offsite Ads (12% / 15%)',
        body: 'Etsy sellers with over $10,000 in trailing 12-month sales are mandatorily enrolled in Etsy Offsite Ads at a 12% attribution fee (15% for optional sellers under $10k). On an Offsite Ad order, total Etsy fees jump from ~10.4% to ~22.4% of gross revenue.',
      },
    ],
    faqs: [
      {
        question: 'Should I price my products higher on Amazon and eBay than on my Shopify store?',
        answer:
          'Verify each marketplace’s price parity rules, or differentiate channels by offering multipacks, bonus accessories, or free shipping thresholds on higher-fee marketplaces.',
      },
      {
        question: 'Do marketplaces charge fees on the shipping amount paid by the buyer?',
        answer:
          'Yes. Amazon, eBay, Etsy, and TikTok Shop all calculate their referral percentage against the total customer payment (Item Price + Buyer-Paid Shipping) to prevent sellers from listing a $1 item with $39 shipping.',
      },
    ],
    relatedToolSlugs: [
      'marketplace-fee-comparison',
      'marketplace-profit-calculator',
      'break-even-roas-calculator',
      'dropshipping-pod-margin-calculator',
    ],
  },
];

export function getGuideBySlug(slug: string): GuideDefinition | undefined {
  return GUIDES_CATALOG.find((g) => g.slug === slug);
}
