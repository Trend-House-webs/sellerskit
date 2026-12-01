import { CategorySlug, ToolCategory } from '../types/sellerkit';

export interface ToolSummary {
  number: number;
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  categorySlug: CategorySlug;
  iconName: string;
  platforms: string[];
  tags: string[];
}

export interface GuideSummary {
  slug: string;
  title: string;
  subtitle: string;
  category: ToolCategory;
  readTime: string;
}

export const CATEGORY_META: Record<
  CategorySlug,
  { name: ToolCategory; slug: CategorySlug; description: string }
> = {
  "profit-pricing": {
    "name": "Profit & Pricing",
    "slug": "profit-pricing",
    "description": "Calculate true unit economics, marketplace referral fees, Break-Even ROAS, return losses, COD remittances, and monthly store P&L statements."
  },
  "shipping-labels": {
    "name": "Shipping & Labels",
    "slug": "shipping-labels",
    "description": "Crop 8.5x11\" sheets to 4x6\" thermal shipping labels, generate 30-up Amazon FNSKU & Avery 5160 sheets, calculate DIM weight, and estimate pallet capacity."
  },
  "catalog-csv": {
    "name": "Catalog & CSV",
    "slug": "catalog-csv",
    "description": "Generate Shopify & WooCommerce Cartesian variant CSVs, bulk-strip image EXIF data into ZIP archives, calculate Safety Stock & EOQ, and mint UPC/EAN barcodes."
  },
  "listing-seo": {
    "name": "Listing & SEO",
    "slug": "listing-seo",
    "description": "Audit marketplace title & bullet character limits, check Google SERP pixel widths, scan listings for policy trigger words, and generate refund policies."
  }
};

export const TOOL_SUMMARIES: ToolSummary[] = [
  {
    "number": 1,
    "slug": "thermal-label-cropper",
    "name": "4x6 Thermal Shipping Label Cropper",
    "shortDescription": "Crop 8.5x11\" carrier PDF sheets into print-ready 4x6\" thermal shipping labels locally in your browser.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Crop",
    "platforms": [
      "Amazon FBA",
      "USPS",
      "UPS",
      "FedEx",
      "eBay",
      "Etsy"
    ],
    "tags": [
      "4x6 thermal",
      "pdf cropper",
      "rollo",
      "zebra",
      "shipping label"
    ]
  },
  {
    "number": 2,
    "slug": "marketplace-profit-calculator",
    "name": "Etsy / eBay / TikTok Shop Profit Calculator",
    "shortDescription": "Calculate exact net profit, margin %, ROI %, and fee breakdowns across Etsy, eBay, TikTok Shop, or Custom rates.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Calculator",
    "platforms": [
      "Etsy",
      "eBay",
      "TikTok Shop",
      "Shopify"
    ],
    "tags": [
      "profit margin",
      "roi",
      "marketplace fees",
      "etsy calculator",
      "ebay fees"
    ]
  },
  {
    "number": 3,
    "slug": "variant-csv-generator",
    "name": "Shopify / WooCommerce Variant CSV Generator",
    "shortDescription": "Generate Cartesian product option combinations (Size, Color, Material) with auto-SKUs and export a ready-to-import CSV.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "Table",
    "platforms": [
      "Shopify",
      "WooCommerce",
      "BigCommerce"
    ],
    "tags": [
      "shopify csv",
      "variant generator",
      "cartesian product",
      "sku matrix"
    ]
  },
  {
    "number": 4,
    "slug": "fnsku-barcode-30-up-sheet",
    "name": "Amazon FNSKU / Barcode 30-Up Label Sheet Generator",
    "shortDescription": "Render scannable Code-128 FNSKU barcodes with item titles on a 3x10 (30-up) Avery 5160 PDF label sheet.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Barcode",
    "platforms": [
      "Amazon FBA",
      "Walmart WFS"
    ],
    "tags": [
      "fnsku",
      "30-up labels",
      "avery 5160",
      "amazon barcode",
      "code128"
    ]
  },
  {
    "number": 5,
    "slug": "bundle-pack-pricing-calculator",
    "name": "Product Bundle & Pack Pricing Calculator",
    "shortDescription": "Compare Single Unit vs 2-Pack, 3-Pack, and Custom Multipacks to unlock higher AOV and fulfillment fee savings.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "PackagePlus",
    "platforms": [
      "Shopify",
      "Amazon",
      "TikTok Shop",
      "WooCommerce"
    ],
    "tags": [
      "bundle pricing",
      "multipack",
      "aov",
      "shipping savings",
      "quantity breaks"
    ]
  },
  {
    "number": 6,
    "slug": "listing-title-bullet-checker",
    "name": "Marketplace Listing Title & Bullet Character Limit Checker",
    "shortDescription": "Audit product titles, 5 feature bullets, and backend tags against Amazon, Etsy, eBay, and TikTok Shop byte/char caps.",
    "category": "Listing & SEO",
    "categorySlug": "listing-seo",
    "iconName": "FileCheck2",
    "platforms": [
      "Amazon",
      "Etsy",
      "eBay",
      "TikTok Shop"
    ],
    "tags": [
      "character counter",
      "amazon title limit",
      "bullet points",
      "listing optimization"
    ]
  },
  {
    "number": 7,
    "slug": "bulk-image-renamer-exif-stripper",
    "name": "Bulk Product Image Renamer & EXIF Stripper (ZIP)",
    "shortDescription": "Rename product photos with SEO/SKU patterns, strip camera EXIF/GPS metadata on a clean canvas, and export a ZIP archive.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "Images",
    "platforms": [
      "Shopify",
      "Amazon",
      "Etsy",
      "WooCommerce"
    ],
    "tags": [
      "exif stripper",
      "image renamer",
      "product photography",
      "bulk zip"
    ]
  },
  {
    "number": 8,
    "slug": "return-refund-loss-calculator",
    "name": "Return & Refund Loss Calculator",
    "shortDescription": "Quantify how product return rates, return postage, unrecovered COGS, and non-refunded fees impact monthly store profit.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "RotateCcw",
    "platforms": [
      "Shopify",
      "Amazon FBA",
      "eBay",
      "TikTok Shop"
    ],
    "tags": [
      "return rate",
      "refund loss",
      "reverse logistics",
      "restocking fee"
    ]
  },
  {
    "number": 9,
    "slug": "break-even-roas-calculator",
    "name": "Break-Even ROAS & Ad Spend Calculator",
    "shortDescription": "Compute exact Contribution Margin, Break-Even ROAS, Target ROAS, Break-Even ACOS %, and Maximum CPC.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "TrendingUp",
    "platforms": [
      "Meta Ads",
      "TikTok Ads",
      "Google Shopping",
      "Amazon PPC"
    ],
    "tags": [
      "break-even roas",
      "acos",
      "max cpc",
      "ad spend",
      "contribution margin"
    ]
  },
  {
    "number": 10,
    "slug": "invoice-packing-slip-generator",
    "name": "Invoice / Packing Slip HTML-to-PDF Generator",
    "shortDescription": "Create clean, branded e-commerce packing slips and customer tax invoices with live line-item totals and instant PDF download.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "FileText",
    "platforms": [
      "Shopify",
      "Etsy",
      "eBay",
      "Wholesale B2B"
    ],
    "tags": [
      "packing slip",
      "pdf invoice",
      "order receipt",
      "b2b wholesale"
    ]
  },
  {
    "number": 11,
    "slug": "avery-5160-address-label-sheet",
    "name": "Avery 5160 / Address Label Sheet Generator",
    "shortDescription": "Batch-format customer shipping addresses into a standard 3x10 (30 labels/sheet) Avery 5160 printable PDF.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Mail",
    "platforms": [
      "USPS",
      "Etsy",
      "Shopify",
      "Direct Mail"
    ],
    "tags": [
      "avery 5160",
      "address labels",
      "30-up sheet",
      "mailing stickers"
    ]
  },
  {
    "number": 12,
    "slug": "wholesale-tiered-discount-calculator",
    "name": "Wholesale / Tiered Bulk Discount Calculator",
    "shortDescription": "Design B2B quantity discount slabs (10–49, 50–99, 100–499, 500+) while protecting your minimum gross margin.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Layers",
    "platforms": [
      "Shopify B2B",
      "Faire",
      "Alibaba",
      "WooCommerce"
    ],
    "tags": [
      "wholesale pricing",
      "quantity tiers",
      "b2b margin",
      "volume discounts"
    ]
  },
  {
    "number": 13,
    "slug": "cart-abandonment-recovery-estimator",
    "name": "Cart Abandonment Recovery Revenue Estimator",
    "shortDescription": "Estimate recoverable monthly orders, gross revenue lift, and net profit from automated email, SMS, and retargeting flows.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "ShoppingCart",
    "platforms": [
      "Shopify",
      "Klaviyo",
      "WooCommerce",
      "BigCommerce"
    ],
    "tags": [
      "cart abandonment",
      "klaviyo roi",
      "email recovery",
      "conversion lift"
    ]
  },
  {
    "number": 14,
    "slug": "cod-remittance-loss-calculator",
    "name": "COD (Cash on Delivery) Remittance & Loss Calculator",
    "shortDescription": "Model Cash-on-Delivery delivery success vs RTO (Return to Origin) shipping losses, courier fees, and tied-up working capital.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Banknote",
    "platforms": [
      "Shopify COD",
      "Courier COD",
      "Emerging Markets",
      "DTC"
    ],
    "tags": [
      "cash on delivery",
      "rto loss",
      "cod remittance",
      "working capital"
    ]
  },
  {
    "number": 15,
    "slug": "multi-currency-psychological-rounder",
    "name": "Multi-Currency Price Converter & Psychological Rounding Tool",
    "shortDescription": "Convert USD product prices into EUR, GBP, CAD, AUD, JPY, and PKR with charm psychological endings (.99, .95, .00).",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Coins",
    "platforms": [
      "Shopify Markets",
      "Amazon Global",
      "Etsy International",
      "WooCommerce"
    ],
    "tags": [
      "psychological pricing",
      "multi-currency",
      "charm pricing",
      "shopify markets"
    ]
  },
  {
    "number": 16,
    "slug": "marketplace-fee-comparison",
    "name": "Marketplace Fee Comparison Calculator",
    "shortDescription": "Compare referral fees, payment fees, net payout, and margin % side-by-side across Amazon, Etsy, eBay, TikTok Shop, and Shopify.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Scale",
    "platforms": [
      "Amazon",
      "Etsy",
      "eBay",
      "TikTok Shop",
      "Shopify"
    ],
    "tags": [
      "fee comparison",
      "amazon vs shopify",
      "etsy vs ebay",
      "channel margin"
    ]
  },
  {
    "number": 17,
    "slug": "safety-stock-reorder-point",
    "name": "Safety Stock & Reorder Point Calculator",
    "shortDescription": "Prevent FBA and warehouse stockouts by calculating buffer Safety Stock, Reorder Point (ROP), and remaining Days of Cover.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "ShieldAlert",
    "platforms": [
      "Amazon FBA",
      "Shopify",
      "3PL Warehouse",
      "Walmart WFS"
    ],
    "tags": [
      "safety stock",
      "reorder point",
      "inventory planning",
      "days of cover",
      "stockout"
    ]
  },
  {
    "number": 18,
    "slug": "eoq-calculator",
    "name": "Economic Order Quantity (EOQ) Calculator",
    "shortDescription": "Find the optimal purchase order batch size that minimizes combined annual supplier ordering costs and warehouse storage fees.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "Boxes",
    "platforms": [
      "Amazon FBA",
      "Shopify",
      "3PL",
      "Wholesale Supply Chain"
    ],
    "tags": [
      "eoq",
      "economic order quantity",
      "inventory holding cost",
      "purchase order"
    ]
  },
  {
    "number": 19,
    "slug": "sku-barcode-prefix-generator",
    "name": "Product SKU & Barcode Prefix Generator",
    "shortDescription": "Batch-generate structured SKUs alongside valid 12-digit UPC-A and 13-digit EAN-13 barcode numbers with Modulo-10 check digits.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "Hash",
    "platforms": [
      "Shopify",
      "Amazon",
      "Walmart",
      "POS Systems"
    ],
    "tags": [
      "sku generator",
      "upc check digit",
      "ean-13",
      "gs1 prefix",
      "barcode table"
    ]
  },
  {
    "number": 20,
    "slug": "seo-meta-pixel-char-checker",
    "name": "SEO Meta Title & Description Pixel/Char Checker for Products",
    "shortDescription": "Measure exact HTML5 Canvas pixel width and character length for product SEO titles & meta descriptions with live Google SERP preview.",
    "category": "Listing & SEO",
    "categorySlug": "listing-seo",
    "iconName": "Search",
    "platforms": [
      "Google Search",
      "Shopify SEO",
      "WooCommerce",
      "BigCommerce"
    ],
    "tags": [
      "serp preview",
      "meta title pixel width",
      "meta description",
      "ecommerce seo"
    ]
  },
  {
    "number": 21,
    "slug": "banned-words-checker",
    "name": "Banned / Trigger Words Checker for Product Listings",
    "shortDescription": "Scan product titles, bullets, and descriptions for restricted medical claims, pesticide triggers, superlatives, and URL violations.",
    "category": "Listing & SEO",
    "categorySlug": "listing-seo",
    "iconName": "AlertTriangle",
    "platforms": [
      "Amazon",
      "TikTok Shop",
      "Etsy",
      "eBay",
      "Meta Ads"
    ],
    "tags": [
      "banned words",
      "amazon pesticide flag",
      "listing suppression",
      "policy compliance"
    ]
  },
  {
    "number": 22,
    "slug": "shipping-box-dim-calculator",
    "name": "Shipping Box Dimensional Weight (DIM) Calculator",
    "shortDescription": "Calculate carrier Dimensional Weight (UPS/FedEx 139, USPS 166, DHL 5000) and compare against actual scale weight.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Box",
    "platforms": [
      "UPS",
      "FedEx",
      "USPS",
      "DHL Express",
      "Amazon FBA"
    ],
    "tags": [
      "dim weight",
      "dimensional divisor 139",
      "divisor 166",
      "billable weight"
    ]
  },
  {
    "number": 23,
    "slug": "pallet-carton-fit-estimator",
    "name": "Pallet / Carton Fit & Stack Estimator",
    "shortDescription": "Calculate master cartons per layer (Ti), vertical layers (Hi), total pallet capacity, cargo weight, and cube utilization %.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Container",
    "platforms": [
      "Amazon FBA LTL",
      "3PL Freight",
      "Ocean Container",
      "Walmart WFS"
    ],
    "tags": [
      "pallet calculator",
      "ti hi",
      "master carton",
      "ltl freight",
      "gma pallet"
    ]
  },
  {
    "number": 24,
    "slug": "sale-discount-strikethrough-calculator",
    "name": "Sale Discount & Strike-Through Price Calculator",
    "shortDescription": "Bidirectionally calculate Compare-At Price, Sale Price, Discount %, Dollar Savings, and ready-to-paste promotional badge copy.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Tag",
    "platforms": [
      "Shopify",
      "Amazon Deals",
      "Etsy Sales",
      "TikTok Shop"
    ],
    "tags": [
      "compare at price",
      "strikethrough price",
      "discount percentage",
      "sale badge"
    ]
  },
  {
    "number": 25,
    "slug": "customer-ltv-repeat-calculator",
    "name": "Customer Lifetime Value (LTV) & Repeat Purchase Calculator",
    "shortDescription": "Calculate Gross Revenue LTV, Gross Profit LTV, and 3:1 LTV:CAC acquisition benchmarks from AOV, purchase frequency, and lifespan.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Users",
    "platforms": [
      "Shopify",
      "Recharge Subscriptions",
      "Amazon Subscribe & Save",
      "DTC"
    ],
    "tags": [
      "customer ltv",
      "clv",
      "ltv to cac ratio",
      "repeat purchase rate",
      "retention"
    ]
  },
  {
    "number": 26,
    "slug": "order-tracking-link-generator",
    "name": "Order Tracking Link Generator (Bulk)",
    "shortDescription": "Convert bulk tracking numbers into direct clickable tracking URLs for USPS, UPS, FedEx, DHL Express, Royal Mail, or Custom templates.",
    "category": "Shipping & Labels",
    "categorySlug": "shipping-labels",
    "iconName": "Truck",
    "platforms": [
      "USPS",
      "UPS",
      "FedEx",
      "DHL Express",
      "Royal Mail"
    ],
    "tags": [
      "tracking links",
      "bulk tracking url",
      "usps tracking",
      "ups fedex links"
    ]
  },
  {
    "number": 27,
    "slug": "refund-exchange-policy-generator",
    "name": "Refund / Exchange Policy Text Generator",
    "shortDescription": "Generate clear, conversion-friendly store Return, Refund & Exchange Policy text tailored to your return window and shipping rules.",
    "category": "Listing & SEO",
    "categorySlug": "listing-seo",
    "iconName": "FileCheck",
    "platforms": [
      "Shopify",
      "WooCommerce",
      "Etsy",
      "Google Merchant Center"
    ],
    "tags": [
      "return policy generator",
      "refund policy",
      "google merchant center",
      "store trust"
    ]
  },
  {
    "number": 28,
    "slug": "dropshipping-pod-margin-calculator",
    "name": "Dropshipping / Print-on-Demand Net Margin Calculator",
    "shortDescription": "Calculate true per-order net profit for Printful, Printify, Gelato, CJdropshipping, or AliExpress SKUs after base cost, print fees, and ads.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "Shirt",
    "platforms": [
      "Printful",
      "Printify",
      "Gelato",
      "Shopify Dropshipping",
      "Etsy POD"
    ],
    "tags": [
      "print on demand",
      "dropshipping margin",
      "printful calculator",
      "printify profit"
    ]
  },
  {
    "number": 29,
    "slug": "promo-coupon-bulk-generator",
    "name": "Promo / Coupon Code Bulk Generator",
    "shortDescription": "Generate up to 1,000 unique, collision-checked alphanumeric promo codes (with ambiguous 0/O/1/I filtering) and export to CSV or TXT.",
    "category": "Catalog & CSV",
    "categorySlug": "catalog-csv",
    "iconName": "Ticket",
    "platforms": [
      "Shopify Discounts",
      "Amazon Promo Codes",
      "WooCommerce",
      "Klaviyo"
    ],
    "tags": [
      "coupon generator",
      "bulk promo codes",
      "unique discount codes",
      "vip codes"
    ]
  },
  {
    "number": 30,
    "slug": "monthly-store-pnl-builder",
    "name": "Monthly Store P&L (Profit & Loss) Summary Builder",
    "shortDescription": "Build a structured e-commerce Profit & Loss statement (Net Sales, Gross Profit, Operating Expenses, EBITDA/Net Income) and export to CSV.",
    "category": "Profit & Pricing",
    "categorySlug": "profit-pricing",
    "iconName": "FileSpreadsheet",
    "platforms": [
      "Shopify",
      "Amazon Seller",
      "Multi-Channel Brands",
      "QuickBooks Prep"
    ],
    "tags": [
      "ecommerce pnl",
      "profit and loss",
      "income statement",
      "net margin",
      "ebitda"
    ]
  }
];

export const GUIDE_SUMMARIES: GuideSummary[] = [
  {
    "slug": "break-even-roas-formula",
    "title": "Break-Even ROAS & Max CPC Formula Guide for E-Commerce Sellers",
    "subtitle": "How to calculate exact Contribution Margin, Break-Even ROAS, Target ROAS, and Maximum Cost-Per-Click across Meta, TikTok, Google Shopping, and Amazon PPC.",
    "category": "Profit & Pricing",
    "readTime": "6 min reference"
  },
  {
    "slug": "dimensional-weight-dim-guide",
    "title": "Dimensional Weight (DIM) Formula & Carrier Divisors Guide (139 vs 166 vs 5000)",
    "subtitle": "Complete reference to volumetric shipping weight calculations across UPS, FedEx, USPS, DHL Express, and Amazon FBA fulfillment.",
    "category": "Shipping & Labels",
    "readTime": "5 min reference"
  },
  {
    "slug": "safety-stock-and-eoq-guide",
    "title": "Safety Stock, Reorder Point (ROP) & Economic Order Quantity (EOQ) Guide",
    "subtitle": "Formulas and worked inventory examples to eliminate stockouts while minimizing warehouse carrying costs.",
    "category": "Catalog & CSV",
    "readTime": "6 min reference"
  },
  {
    "slug": "marketplace-fees-comparison",
    "title": "2026 Marketplace Fees Comparison: Amazon vs Etsy vs eBay vs TikTok Shop vs Shopify",
    "subtitle": "Side-by-side breakdown of referral commissions, payment processing rates, fixed per-order fees, and hidden ad charges.",
    "category": "Profit & Pricing",
    "readTime": "7 min reference"
  }
];

export const POPULAR_TOOL_SLUGS: string[] = [
  "thermal-label-cropper",
  "marketplace-profit-calculator",
  "variant-csv-generator",
  "fnsku-barcode-30-up-sheet",
  "break-even-roas-calculator",
  "bulk-image-renamer-exif-stripper",
  "shipping-box-dim-calculator",
  "marketplace-fee-comparison"
];

export const HOMEPAGE_PREVIEW_SLUGS: string[] = [
  "thermal-label-cropper",
  "marketplace-profit-calculator",
  "variant-csv-generator",
  "fnsku-barcode-30-up-sheet",
  "break-even-roas-calculator",
  "bulk-image-renamer-exif-stripper",
  "shipping-box-dim-calculator",
  "marketplace-fee-comparison",
  "safety-stock-reorder-point",
  "listing-title-bullet-checker",
  "seo-meta-pixel-char-checker",
  "monthly-store-pnl-builder"
];

const TOOL_SHORT_LABELS: Record<string, string> = {
  'thermal-label-cropper': '4×6 Label Cropper',
  'marketplace-profit-calculator': 'Marketplace Profit Calculator',
  'variant-csv-generator': 'Variant CSV Generator',
  'fnsku-barcode-30-up-sheet': 'FNSKU 30-Up Sheet Maker',
  'bundle-pack-pricing-calculator': 'Bundle Pricing Calculator',
  'listing-title-bullet-checker': 'Title & Bullet Limit Checker',
  'bulk-image-renamer-exif-stripper': 'Image & EXIF Stripper',
  'return-refund-loss-calculator': 'Return Loss Calculator',
  'break-even-roas-calculator': 'Break-Even ROAS Calculator',
  'invoice-packing-slip-generator': 'Packing Slip PDF Generator',
  'avery-5160-address-label-sheet': 'Avery 5160 Label Generator',
  'wholesale-tiered-discount-calculator': 'Wholesale Tier Calculator',
  'cart-abandonment-recovery-estimator': 'Cart Recovery Estimator',
  'cod-remittance-loss-calculator': 'COD Remittance Calculator',
  'multi-currency-psychological-rounder': 'Currency Price Rounder',
  'marketplace-fee-comparison': 'Fee Comparison Calculator',
  'safety-stock-reorder-point': 'Safety Stock Calculator',
  'eoq-calculator': 'EOQ Inventory Calculator',
  'sku-barcode-prefix-generator': 'SKU & Barcode Generator',
  'seo-meta-pixel-char-checker': 'SERP Pixel Width Checker',
  'banned-words-checker': 'Banned Words Checker',
  'shipping-box-dim-calculator': 'DIM Weight Calculator',
  'pallet-carton-fit-estimator': 'Pallet Ti×Hi Estimator',
  'sale-discount-strikethrough-calculator': 'Sale Discount Calculator',
  'customer-ltv-repeat-calculator': 'Customer LTV Calculator',
  'order-tracking-link-generator': 'Tracking Link Generator',
  'refund-exchange-policy-generator': 'Refund Policy Generator',
  'dropshipping-pod-margin-calculator': 'POD Margin Calculator',
  'promo-coupon-bulk-generator': 'Bulk Coupon Generator',
  'monthly-store-pnl-builder': 'Monthly Store P&L Builder',
};

export function getToolCtaLabel(slug: string, fallbackName?: string): string {
  const shortLabel = TOOL_SHORT_LABELS[slug] || fallbackName || 'Seller Tool';
  return `Open ${shortLabel}`;
}

export function getToolSummaryBySlug(slug: string): ToolSummary | undefined {
  return TOOL_SUMMARIES.find((t) => t.slug === slug);
}

export function getGuideSummaryBySlug(slug: string): GuideSummary | undefined {
  return GUIDE_SUMMARIES.find((g) => g.slug === slug);
}
