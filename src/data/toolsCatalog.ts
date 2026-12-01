import { ToolDefinition, ToolCategory, CategorySlug } from '../types/sellerkit';

export const CATEGORY_META: Record<
  CategorySlug,
  { name: ToolCategory; slug: CategorySlug; description: string }
> = {
  'profit-pricing': {
    name: 'Profit & Pricing',
    slug: 'profit-pricing',
    description:
      'Calculate true unit economics, marketplace referral fees, Break-Even ROAS, return losses, COD remittances, and monthly store P&L statements.',
  },
  'shipping-labels': {
    name: 'Shipping & Labels',
    slug: 'shipping-labels',
    description:
      'Crop 8.5x11" sheets to 4x6" thermal shipping labels, generate 30-up Amazon FNSKU & Avery 5160 sheets, calculate DIM weight, and estimate pallet capacity.',
  },
  'catalog-csv': {
    name: 'Catalog & CSV',
    slug: 'catalog-csv',
    description:
      'Generate Shopify & WooCommerce Cartesian variant CSVs, bulk-strip image EXIF data into ZIP archives, calculate Safety Stock & EOQ, and mint UPC/EAN barcodes.',
  },
  'listing-seo': {
    name: 'Listing & SEO',
    slug: 'listing-seo',
    description:
      'Audit marketplace title & bullet character limits, check Google SERP pixel widths, scan listings for policy trigger words, and generate refund policies.',
  },
};

export const TOOLS_CATALOG: ToolDefinition[] = [
  {
    number: 1,
    slug: 'thermal-label-cropper',
    name: '4x6 Thermal Shipping Label Cropper',
    shortDescription:
      'Crop 8.5x11" carrier PDF sheets into print-ready 4x6" thermal shipping labels locally in your browser.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Crop',
    platforms: ['Amazon FBA', 'USPS', 'UPS', 'FedEx', 'eBay', 'Etsy'],
    tags: ['4x6 thermal', 'pdf cropper', 'rollo', 'zebra', 'shipping label'],
    quickAnswer:
      'The 4x6 Thermal Shipping Label Cropper extracts a single 4x6" shipping label from a standard 8.5x11" PDF page so it prints edge-to-edge on Rollo, Zebra, or Dymo 4XL thermal printers. Because PDF cropping executes 100% locally via WebAssembly/pdf-lib, customer names and street addresses never leave your computer.',
    howToUse: [
      'Drop your 8.5x11" carrier shipping label PDF into the upload box, or use the preloaded USPS Priority Mail sample sheet.',
      'Select a quick quadrant preset (Top-Left, Top-Right, Bottom-Left, Bottom-Right) or fine-tune custom X, Y, Width, and Height percentages.',
      'Verify the green 4x6" cutting boundary over the live shipping label canvas.',
      'Click "Download Cropped 4x6 PDF" to generate a 288x432 pt (4x6 inch) PDF ready for thermal printing.',
    ],
    formulaAndExample: {
      formula: 'Target Page Size = 288 pt × 432 pt (4 in × 6 in @ 72 DPI)',
      explanation:
        'A standard US Letter sheet measures 612 × 792 points (8.5 × 11 inches). The cropper maps your percentage bounding box onto the source PDF coordinate plane and embeds that region into a dedicated 288 × 432 pt page.',
      workedExample:
        'For a Top-Left USPS/Amazon FBA single label (X: 4%, Y: 3%, Width: 47%, Height: 55%), the cropper extracts a 287.6 × 435.6 pt region from the 612 × 792 pt sheet and scales it cleanly into a 4x6" thermal page.',
    },
    faqs: [
      {
        question: 'Are my customer shipping addresses uploaded to any server?',
        answer:
          'No. SellerKit processes your PDF directly inside your browser memory using client-side pdf-lib. Zero bytes of your shipping labels or buyer PII are transmitted over the network.',
      },
      {
        question: 'Which thermal printers support the exported 4x6 PDF?',
        answer:
          'The exported 4x6" (101.6 × 152.4 mm) PDF works seamlessly with Rollo, Zebra ZD420/ZP450, Dymo LabelWriter 4XL, Munbyn, Nelko, and Brother QL-1100 thermal printers.',
      },
      {
        question: 'What if my carrier puts the label on the bottom half or sideways?',
        answer:
          'Choose the Bottom-Left or Bottom-Right preset, or adjust the X%, Y%, Width%, and Height% sliders until the green crop frame surrounds your barcode and address block.',
      },
      {
        question: 'Why does printing an 8.5x11 PDF directly on a 4x6 printer look tiny?',
        answer:
          'Printer drivers shrink the entire 8.5x11" page to fit onto a 4x6" sticker, leaving 75% blank whitespace and making barcodes unreadable to carrier scanners. Cropping the page bounding box fixes this permanently.',
      },
    ],
    relatedSlugs: [
      'fnsku-barcode-30-up-sheet',
      'avery-5160-address-label-sheet',
      'shipping-box-dim-calculator',
      'invoice-packing-slip-generator',
    ],
  },
  {
    number: 2,
    slug: 'marketplace-profit-calculator',
    name: 'Etsy / eBay / TikTok Shop Profit Calculator',
    shortDescription:
      'Calculate exact net profit, margin %, ROI %, and fee breakdowns across Etsy, eBay, TikTok Shop, or Custom rates.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Calculator',
    platforms: ['Etsy', 'eBay', 'TikTok Shop', 'Shopify'],
    tags: ['profit margin', 'roi', 'marketplace fees', 'etsy calculator', 'ebay fees'],
    quickAnswer:
      'The Marketplace Profit Calculator computes your true per-order net profit, gross profit margin %, and return on investment (ROI %) after deducting Cost of Goods Sold (COGS), outbound shipping label cost, referral fees, payment processing fees, and offsite ad charges.',
    howToUse: [
      'Click a marketplace preset (Etsy, eBay, TikTok Shop, or Custom) to pre-load standard referral and payment processing fee percentages.',
      'Enter your item selling price and any shipping fee charged to the buyer.',
      'Enter your landed product cost (COGS) and actual carrier shipping label expense.',
      'Review the live profit breakdown and click "Download CSV Report" to save the SKU margin audit.',
    ],
    formulaAndExample: {
      formula:
        'Net Profit = (Price + Buyer Shipping) − COGS − Label Cost − [(Price + Buyer Shipping) × (Marketplace % + Processing % + Ad %)] − Fixed Fee',
      explanation:
        'Most marketplaces assess referral and payment processing percentages against the total amount collected from the buyer (item price plus buyer-paid shipping).',
      workedExample:
        'Sell an item on Etsy for $38.00 with $4.00 buyer shipping ($42.00 gross). With $11.00 COGS, $4.20 shipping label, 6.5% transaction fee ($2.73), and 3% + $0.25 processing ($1.51), total costs are $19.44, leaving $22.56 Net Profit (53.7% margin, 148.4% ROI).',
    },
    faqs: [
      {
        question: 'Does Etsy charge the 6.5% transaction fee on shipping charged to the buyer?',
        answer:
          'Yes. Etsy applies its 6.5% transaction fee and payment processing percentage to the total order amount, including shipping and gift wrap charges paid by the buyer.',
      },
      {
        question: 'What is the difference between Profit Margin % and ROI %?',
        answer:
          'Profit Margin % divides Net Profit by Gross Revenue (showing how many cents of each revenue dollar you keep), whereas ROI % divides Net Profit by your upfront capital invested in COGS and shipping.',
      },
      {
        question: 'How are TikTok Shop referral fees calculated?',
        answer:
          'TikTok Shop US typically charges a 6% referral fee (or category-specific promotional rate) on the customer payment plus a small transaction refund reserve on returns.',
      },
      {
        question: 'Can I model Etsy Offsite Ads (12% or 15%) in this calculator?',
        answer:
          'Yes. Enter 12% or 15% in the Offsite / Ad Fee % input to stress-test whether your SKU stays profitable on attributed offsite ad orders.',
      },
    ],
    relatedSlugs: [
      'marketplace-fee-comparison',
      'break-even-roas-calculator',
      'return-refund-loss-calculator',
      'bundle-pack-pricing-calculator',
    ],
  },
  {
    number: 3,
    slug: 'variant-csv-generator',
    name: 'Shopify / WooCommerce Variant CSV Generator',
    shortDescription:
      'Generate Cartesian product option combinations (Size, Color, Material) with auto-SKUs and export a ready-to-import CSV.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'Table',
    platforms: ['Shopify', 'WooCommerce', 'BigCommerce'],
    tags: ['shopify csv', 'variant generator', 'cartesian product', 'sku matrix'],
    quickAnswer:
      'The Variant CSV Generator builds every Cartesian combination of your product options (e.g., 4 Sizes × 3 Colors × 2 Fabrics = 24 SKUs) in real time, assigns structured SKU codes, and exports a clean Shopify/WooCommerce import `.csv` file.',
    howToUse: [
      'Enter your base product title, SKU prefix, default retail price, inventory quantity, and unit weight in grams.',
      'Define up to 3 option groups (such as Size, Color, Material) with comma-separated values.',
      'Inspect the generated variant matrix table showing handles, option columns, and auto-formatted SKUs.',
      'Click "Download Variant CSV" to export a standards-compliant product import spreadsheet.',
    ],
    formulaAndExample: {
      formula: 'Total Variants = |Option 1 Values| × |Option 2 Values| × |Option 3 Values|',
      explanation:
        'Each unique tuple in the Cartesian product becomes a child variant row linked to the parent product handle with a deterministic SKU slug.',
      workedExample:
        'If Option 1 (Size) has 4 values (S, M, L, XL) and Option 2 (Color) has 3 values (Black, Navy, Olive), the tool generates 4 × 3 = 12 rows with SKUs from TEE-S-BLAC through TEE-XL-OLIV.',
    },
    faqs: [
      {
        question: 'What is Shopify’s maximum variant limit per product?',
        answer:
          'Standard Shopify stores allow up to 3 option groups and 100 variants per product (or up to 2,000 variants on updated GraphQL catalog schemas).',
      },
      {
        question: 'How does the generator format child SKUs?',
        answer:
          'It combines your uppercase SKU prefix with up to 4 alphanumeric characters from each option value separated by hyphens (for example, `HOOD-L-CHAR`).',
      },
      {
        question: 'Can I open the downloaded CSV in Excel or Google Sheets before importing?',
        answer:
          'Yes. The exported CSV uses standard UTF-8 encoding with properly escaped cells so you can customize individual variant prices or barcode columns.',
      },
      {
        question: 'How is the product Handle generated?',
        answer:
          'The product title is lowercased and non-alphanumeric spaces/punctuation are converted to URL-safe hyphens (e.g., `Merino Wool Crewneck` becomes `merino-wool-crewneck`).',
      },
    ],
    relatedSlugs: [
      'sku-barcode-prefix-generator',
      'bulk-image-renamer-exif-stripper',
      'promo-coupon-bulk-generator',
      'fnsku-barcode-30-up-sheet',
    ],
  },
  {
    number: 4,
    slug: 'fnsku-barcode-30-up-sheet',
    name: 'Amazon FNSKU / Barcode 30-Up Label Sheet Generator',
    shortDescription:
      'Render scannable Code-128 FNSKU barcodes with item titles on a 3x10 (30-up) Avery 5160 PDF label sheet.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Barcode',
    platforms: ['Amazon FBA', 'Walmart WFS'],
    tags: ['fnsku', '30-up labels', 'avery 5160', 'amazon barcode', 'code128'],
    quickAnswer:
      'Generate crisp, scannable Code-128 Amazon FNSKU or SKU barcode sheets formatted for standard 30-up (3 columns × 10 rows, 1" × 2-5/8") laser/inkjet label paper. Ideal when Seller Central only gives you a single label or when re-labeling FBA inventory.',
    howToUse: [
      'Enter your FNSKU code (e.g., X002K8LM9P), concise product title, item condition (New, Renewed), and how many labels to populate.',
      'Preview the live Code-128 vector barcode and 3×10 sheet grid on the right panel.',
      'Verify that the quiet zones and FNSKU alphanumeric text are clear and centered.',
      'Click "Export 30-Up PDF Sheet" to download a US Letter PDF calibrated for Avery 5160 / 30-up sheets.',
    ],
    formulaAndExample: {
      formula: 'Sheet Layout = 3 Columns × 10 Rows = 30 Labels per 8.5" × 11" Page',
      explanation:
        'Each label cell measures 2.625" × 1.0" (189 pt × 72 pt) with 0.5" top/bottom sheet margins and quiet zones around the Code-128 symbology.',
      workedExample:
        'Entering FNSKU X002K8LM9P with quantity 30 fills all 30 cells on a single US Letter PDF page ready to print at 100% actual scale.',
    },
    faqs: [
      {
        question: 'What print scaling setting should I use for 30-up FNSKU sheets?',
        answer:
          'Always set your PDF viewer print dialog to "Actual Size" or "Scale: 100%". Never use "Fit to Page," which shifts rows out of alignment with die-cut sticker edges.',
      },
      {
        question: 'What barcode symbology does Amazon FBA require for FNSKUs?',
        answer:
          'Amazon FNSKU labels (starting with X00 or B00) use Code-128A/B barcode symbology printed in black ink on non-reflective white label stock.',
      },
      {
        question: 'Can I mix multiple SKUs on the same 30-up sheet?',
        answer:
          'Yes. You can add multiple SKU lines with custom quantities (for example, 15 labels of SKU A and 15 labels of SKU B) to fill a single 30-label sheet without wasting sticker stock.',
      },
      {
        question: 'Do FNSKU labels need the product title and condition printed below the barcode?',
        answer:
          'Yes. Amazon FBA prep guidelines require the FNSKU barcode, human-readable FNSKU string, abbreviated title, and item condition (e.g., New) on every unit.',
      },
    ],
    relatedSlugs: [
      'thermal-label-cropper',
      'avery-5160-address-label-sheet',
      'sku-barcode-prefix-generator',
      'pallet-carton-fit-estimator',
    ],
  },
  {
    number: 5,
    slug: 'bundle-pack-pricing-calculator',
    name: 'Product Bundle & Pack Pricing Calculator',
    shortDescription:
      'Compare Single Unit vs 2-Pack, 3-Pack, and Custom Multipacks to unlock higher AOV and fulfillment fee savings.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'PackagePlus',
    platforms: ['Shopify', 'Amazon', 'TikTok Shop', 'WooCommerce'],
    tags: ['bundle pricing', 'multipack', 'aov', 'shipping savings', 'quantity breaks'],
    quickAnswer:
      'The Product Bundle & Pack Pricing Calculator models how consolidating 2, 3, or N units into one shipment reduces per-unit fulfillment costs, letting you offer customers a 10%–20% bundle discount while earning higher absolute dollar profit per order.',
    howToUse: [
      'Input your single-unit retail price, unit COGS, single-unit outbound shipping cost, and platform fee %.',
      'Enter any incremental multipack box/polybag cost and the shipping savings per additional unit shipped together.',
      'Set buyer discount percentages for 2-Pack, 3-Pack, and a custom quantity pack.',
      'Compare net profit dollars, margin %, and customer savings side by side across all four tiers.',
    ],
    formulaAndExample: {
      formula:
        'Bundle Net Profit = [Unit Price × N × (1 − Discount %)] − (Unit COGS × N + Pack Box) − [Ship₁ + (N − 1) × (Ship₁ − Savings)] − Fees',
      explanation:
        'Because the first unit absorbs the base carrier pick-and-pack or zone base rate, adding a second or third unit increases postage slightly while multiplying gross revenue.',
      workedExample:
        'A $25 item with $7 COGS and $4.50 shipping earns $10.50 as a single unit. A 2-Pack with 10% buyer discount ($45.00), $0.50 box cost, and $2.50 shipping savings on unit #2 costs $6.50 total to ship—yielding $18.60 net profit (+77% more profit per checkout).',
    },
    faqs: [
      {
        question: 'Why do 2-packs and 3-packs often increase net profit even with a 15% discount?',
        answer:
          'Shipping a single 8 oz item might cost $4.50, while shipping two 8 oz items in the same box costs only $5.40. That $3.60 fulfillment saving easily funds the customer discount.',
      },
      {
        question: 'How does bundling improve Paid Ads (Meta / TikTok / PPC) profitability?',
        answer:
          'Customer Acquisition Cost (CAC) is paid per checkout. Raising Average Order Value (AOV) from $25 to $60 via a 3-pack more than doubles contribution dollars available to pay for the click.',
      },
      {
        question: 'Should I create virtual bundles or pre-packaged master SKU multipacks?',
        answer:
          'On Shopify/DTC, virtual bundle apps can pick from single-unit stock. On Amazon FBA, physically polybagging a 2-pack under its own FNSKU guarantees a single FBA pick-and-pack fee instead of two.',
      },
      {
        question: 'What is a healthy discount stair-step for 2-pack and 3-pack offers?',
        answer:
          'Most high-converting DTC brands offer 10% off on 2-packs and 15%–20% off on 3-packs so the savings badge feels meaningful without eroding unit contribution.',
      },
    ],
    relatedSlugs: [
      'wholesale-tiered-discount-calculator',
      'marketplace-profit-calculator',
      'sale-discount-strikethrough-calculator',
      'break-even-roas-calculator',
    ],
  },
  {
    number: 6,
    slug: 'listing-title-bullet-checker',
    name: 'Marketplace Listing Title & Bullet Character Limit Checker',
    shortDescription:
      'Audit product titles, 5 feature bullets, and backend tags against Amazon, Etsy, eBay, and TikTok Shop byte/char caps.',
    category: 'Listing & SEO',
    categorySlug: 'listing-seo',
    iconName: 'FileCheck2',
    platforms: ['Amazon', 'Etsy', 'eBay', 'TikTok Shop'],
    tags: ['character counter', 'amazon title limit', 'bullet points', 'listing optimization'],
    quickAnswer:
      'Prevent truncated titles and suppressed listings by checking your product title, 5 feature bullets, and search tags against strict marketplace character limits (Amazon 200-char title, eBay 80-char title, Etsy 140-char title) alongside duplicate word density.',
    howToUse: [
      'Choose a marketplace preset (Amazon, Etsy, eBay, TikTok Shop, or Custom limits).',
      'Type or paste your product title, up to 5 bullet points, and comma-separated backend keywords.',
      'Watch the live character bars turn amber near capacity and rose if over the marketplace ceiling.',
      'Check the Keyword Repetition & Compliance summary, then copy your formatted listing text in one click.',
    ],
    formulaAndExample: {
      formula: 'Remaining Characters = Marketplace Ceiling − Current String Length (UTF-8 Bytes)',
      explanation:
        'Marketplaces enforce hard character and byte ceilings; exceeding them truncates mobile titles or blocks catalog feeds from saving.',
      workedExample:
        'An eBay listing title has a hard 80-character limit. Writing a 76-character title leaves 4 spare characters and displays a green compliant bar.',
    },
    faqs: [
      {
        question: 'What is Amazon’s recommended vs maximum product title length?',
        answer:
          'Amazon enforces a 200-character maximum in most categories, while recommending under 80–120 characters so mobile search snippets do not truncate key attributes.',
      },
      {
        question: 'Why does eBay enforce a strict 80-character title limit?',
        answer:
          'eBay standardizes search results around concise 80-character titles; every character counts, so avoid filler words like "WOW", "L@@K", or redundant punctuation.',
      },
      {
        question: 'How long should Amazon bullet points be?',
        answer:
          'Keep each of the 5 Amazon bullet points between 180 and 250 characters (under 1,000 total bytes across all 5 bullets) for rapid mobile scanning and full keyword indexing.',
      },
      {
        question: 'Does repeating a keyword 5 times in my title boost marketplace ranking?',
        answer:
          'No. Modern marketplace search engines index unique tokens once; stuffing duplicate words wastes character space and hurts click-through rate (CTR).',
      },
    ],
    relatedSlugs: [
      'banned-words-checker',
      'seo-meta-pixel-char-checker',
      'refund-exchange-policy-generator',
      'variant-csv-generator',
    ],
  },
  {
    number: 7,
    slug: 'bulk-image-renamer-exif-stripper',
    name: 'Bulk Product Image Renamer & EXIF Stripper (ZIP)',
    shortDescription:
      'Rename product photos with SEO/SKU patterns, strip camera EXIF/GPS metadata on a clean canvas, and export a ZIP archive.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'Images',
    platforms: ['Shopify', 'Amazon', 'Etsy', 'WooCommerce'],
    tags: ['exif stripper', 'image renamer', 'product photography', 'bulk zip'],
    quickAnswer:
      'Upload product photos (or load the built-in studio samples), apply a standardized naming pattern like `{sku}-{index}.jpg`, strip hidden camera EXIF/GPS/serial metadata by re-encoding onto an HTML5 Canvas locally, and download all cleaned files as a single `.zip` archive.',
    howToUse: [
      'Select multiple product images from your device or click "Load 3 Sample Product Photos" to test immediately.',
      'Set your SKU/SEO base slug (e.g., `merino-crew-navy`), separator, and starting index number.',
      'Preview the old filename vs new clean filename and dimension telemetry.',
      'Click "Strip EXIF & Download .ZIP" to re-encode clean image buffers and download your ZIP bundle.',
    ],
    formulaAndExample: {
      formula: 'Output Image = Canvas2D.drawImage(Source) → toDataURL("image/jpeg", 0.92) → JSZip',
      explanation:
        'Drawing an image onto an HTML5 2D canvas copies only the raw RGB pixel matrix, completely discarding embedded EXIF tags, GPS coordinates, camera serial numbers, and Photoshop edit history.',
      workedExample:
        'Three raw camera photos (`DSC_9841.JPG`, `DSC_9842.JPG`, `DSC_9843.JPG`) with SKU slug `leather-tote-tan` become `leather-tote-tan-01.jpg`, `leather-tote-tan-02.jpg`, and `leather-tote-tan-03.jpg` inside a single downloadable ZIP.',
    },
    faqs: [
      {
        question: 'Why should e-commerce sellers strip EXIF metadata from product photos?',
        answer:
          'Raw smartphone and DSLR photos often embed home/warehouse GPS coordinates, device owner names, and software history. Stripping EXIF protects seller privacy and trims unnecessary file overhead.',
      },
      {
        question: 'Does SEO filename standardization help Google Image Search?',
        answer:
          'Yes. Descriptive filenames like `cast-iron-skillet-12-inch-01.jpg` give Google Shopping and organic image crawlers explicit entity context compared to `IMG_4829.JPG`.',
      },
      {
        question: 'Are my product photos uploaded to an external server to build the ZIP?',
        answer:
          'Never. Both the HTML5 Canvas re-encoding and JSZip archive compression happen 100% inside your local browser tab.',
      },
      {
        question: 'Can I match Shopify’s variant image naming convention?',
        answer:
          'Yes. Naming images consistently with your SKU or product handle makes bulk CSV image URL mapping fast and error-free.',
      },
    ],
    relatedSlugs: [
      'variant-csv-generator',
      'sku-barcode-prefix-generator',
      'seo-meta-pixel-char-checker',
      'listing-title-bullet-checker',
    ],
  },
  {
    number: 8,
    slug: 'return-refund-loss-calculator',
    name: 'Return & Refund Loss Calculator',
    shortDescription:
      'Quantify how product return rates, return postage, unrecovered COGS, and non-refunded fees impact monthly store profit.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'RotateCcw',
    platforms: ['Shopify', 'Amazon FBA', 'eBay', 'TikTok Shop'],
    tags: ['return rate', 'refund loss', 'reverse logistics', 'restocking fee'],
    quickAnswer:
      'A 10% return rate rarely costs just 10% of profit—because you lose outbound shipping, return label postage, damaged/unrecoverable inventory value, and non-refundable payment processing fees. This calculator reveals your true post-return net profit.',
    howToUse: [
      'Enter your monthly order volume, average selling price, and product return rate %.',
      'Input unit COGS, outbound shipping cost, return shipping label cost, and platform fee %.',
      'Specify what percentage of returned inventory value is recoverable (resellable) and any restocking fee % charged.',
      'Inspect your Loss Per Returned Order, Total Monthly Return Drag, and True Post-Return Net Profit.',
    ],
    formulaAndExample: {
      formula:
        'Loss Per Return = Unrecovered COGS + Outbound Shipping + Return Label + Retained Fees − Restocking Fee',
      explanation:
        'When a buyer returns an order, you refund the selling price AND absorb the sunk fulfillment costs plus any inventory write-down.',
      workedExample:
        'At 500 orders/month ($50 price, $15 COGS, $5 outbound ship, $5 return ship, 50% inventory recovery), an 8% return rate (40 returns) costs $17.50 dead loss per return = $700/mo in direct return losses on top of lost gross margin.',
    },
    faqs: [
      {
        question: 'Do payment processors like Stripe and Shopify Payments refund processing fees on returns?',
        answer:
          'No. Major payment processors keep the original ~2.9% + $0.30 processing fee even when you refund a customer 100% of their order.',
      },
      {
        question: 'What is a typical e-commerce return rate by category?',
        answer:
          'Home goods and consumables average 4%–7%, consumer electronics average 8%–12%, and apparel/footwear often reach 18%–30% due to sizing mismatches.',
      },
      {
        question: 'What does Inventory Recovery % mean?',
        answer:
          'If 70% of returned items arrive in pristine condition and can be restocked as new while 30% must be liquidated or discarded, your inventory recovery rate is 70%.',
      },
      {
        question: 'How much does charging a small return label deduction improve net margin?',
        answer:
          'Deducting a flat $6 return label fee (or 10% restocking fee where compliant) often cuts dead-weight return losses by 35%–50%.',
      },
    ],
    relatedSlugs: [
      'marketplace-profit-calculator',
      'cod-remittance-loss-calculator',
      'refund-exchange-policy-generator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 9,
    slug: 'break-even-roas-calculator',
    name: 'Break-Even ROAS & Ad Spend Calculator',
    shortDescription:
      'Compute exact Contribution Margin, Break-Even ROAS, Target ROAS, Break-Even ACOS %, and Maximum CPC.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'TrendingUp',
    platforms: ['Meta Ads', 'TikTok Ads', 'Google Shopping', 'Amazon PPC'],
    tags: ['break-even roas', 'acos', 'max cpc', 'ad spend', 'contribution margin'],
    quickAnswer:
      'Before scaling Meta, TikTok, Google Shopping, or Amazon PPC campaigns, you must know the exact Return on Ad Spend (ROAS) where ad cost equals pre-ad contribution margin. Any ROAS above your Break-Even ROAS generates pure net profit.',
    howToUse: [
      'Enter your product selling price, landed COGS, outbound shipping/fulfillment cost, and variable platform/payment fee %.',
      'Set your desired Target Net Profit Margin % (e.g., 15%) and store Conversion Rate % (e.g., 2.5%).',
      'Read your exact Break-Even ROAS multiplier (e.g., 2.00x), Break-Even ACOS %, and Target ROAS.',
      'Use the Max CPA and Max CPC benchmarks to set bid caps in your ad manager.',
    ],
    formulaAndExample: {
      formula: 'Break-Even ROAS = Selling Price ÷ (Selling Price − COGS − Shipping − Platform Fees)',
      explanation:
        'Break-Even ROAS is the reciprocal of your pre-ad Contribution Margin percentage (1 ÷ Contribution Margin %).',
      workedExample:
        'On a $60 product with $18 COGS, $6 shipping, and 10% fees ($6), pre-ad Contribution Margin is $30 (50%). Break-Even ROAS = $60 ÷ $30 = 2.00x (50% Break-Even ACOS). At a 2.5% conversion rate, Max Break-Even CPC is $30 × 2.5% = $0.75.',
    },
    faqs: [
      {
        question: 'How do I convert Break-Even ROAS to Amazon PPC Break-Even ACOS %?',
        answer:
          'ACOS (Advertising Cost of Sales) is the exact inverse of ROAS: `ACOS % = 100% ÷ ROAS`, which equals your pre-ad Contribution Margin %.',
      },
      {
        question: 'Why is a 2.0x ROAS profitable for one brand but money-losing for another?',
        answer:
          'A high-margin skincare brand with a 75% contribution margin breaks even at 1.33x ROAS, whereas a low-margin electronics reseller with a 25% contribution margin loses money below 4.00x ROAS.',
      },
      {
        question: 'How is Max CPC (Cost Per Click) calculated from Break-Even CPA?',
        answer:
          'Multiply your maximum allowable ad spend per order (Contribution Margin $) by your landing page conversion rate. If you can spend $30 per order and 2% of clicks buy, you can pay up to $0.60 per click.',
      },
      {
        question: 'Should fixed overhead like software or rent be included in Break-Even ROAS?',
        answer:
          'No. Break-Even ROAS uses variable unit contribution margin. Fixed monthly overhead is covered once cumulative post-ad contribution dollars exceed monthly OPEX.',
      },
    ],
    relatedSlugs: [
      'marketplace-profit-calculator',
      'customer-ltv-repeat-calculator',
      'dropshipping-pod-margin-calculator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 10,
    slug: 'invoice-packing-slip-generator',
    name: 'Invoice / Packing Slip HTML-to-PDF Generator',
    shortDescription:
      'Create clean, branded e-commerce packing slips and customer tax invoices with live line-item totals and instant PDF download.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'FileText',
    platforms: ['Shopify', 'Etsy', 'eBay', 'Wholesale B2B'],
    tags: ['packing slip', 'pdf invoice', 'order receipt', 'b2b wholesale'],
    quickAnswer:
      'Generate professional, print-ready customer invoices and box packing slips with your store branding, order number, SKU line items, discounts, and tax calculations—exported directly to PDF in your browser.',
    howToUse: [
      'Fill in your Seller Brand Name & Return Address along with the Buyer Ship-To details.',
      'Set the Order #, Date, Tax Rate %, and any promo discount amount.',
      'Add or edit line items (Product Title, SKU, Quantity, Unit Price).',
      'Preview the formatted document and click "Download Invoice PDF" to save a crisp US Letter PDF.',
    ],
    formulaAndExample: {
      formula: 'Grand Total = (∑(Qty × Unit Price) − Discount) × (1 + Tax Rate %)',
      explanation:
        'Each line item multiplies quantity by unit price to build the subtotal, deducts order-level discounts, applies sales tax/VAT, and renders a formatted commercial invoice.',
      workedExample:
        'Two units at $34.00 ($68.00) plus one item at $22.00 ($90.00 subtotal) minus a $10.00 discount ($80.00 taxable) with 8% tax ($6.40) totals $86.40.',
    },
    faqs: [
      {
        question: 'Can I include this PDF inside wholesale B2B cartons or B2C packages?',
        answer:
          'Yes. The clean monochrome-friendly layout prints sharply on both standard office laser printers and 4x6 thermal printers when scaled.',
      },
      {
        question: 'Does SellerKit store my customer names or invoice history?',
        answer:
          'No. Invoice generation uses client-side jsPDF inside your browser tab; closing the tab clears all customer data automatically.',
      },
      {
        question: 'Why do corporate buyers request a PDF invoice for marketplace orders?',
        answer:
          'Business buyers need an itemized receipt showing seller info, order date, SKU breakdown, and tax amount for expense reimbursement.',
      },
      {
        question: 'Can I add custom order notes or return instructions at the bottom?',
        answer:
          'Yes. Edit the Footer Notes field to include warranty info, thank-you messages, or return portal instructions.',
      },
    ],
    relatedSlugs: [
      'thermal-label-cropper',
      'avery-5160-address-label-sheet',
      'order-tracking-link-generator',
      'refund-exchange-policy-generator',
    ],
  },
  {
    number: 11,
    slug: 'avery-5160-address-label-sheet',
    name: 'Avery 5160 / Address Label Sheet Generator',
    shortDescription:
      'Batch-format customer shipping addresses into a standard 3x10 (30 labels/sheet) Avery 5160 printable PDF.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Mail',
    platforms: ['USPS', 'Etsy', 'Shopify', 'Direct Mail'],
    tags: ['avery 5160', 'address labels', '30-up sheet', 'mailing stickers'],
    quickAnswer:
      'Paste or enter up to 30 customer shipping addresses per sheet (Name | Street | City, State ZIP | Country) to preview and export a calibrated 3-column × 10-row Avery 5160 address label PDF.',
    howToUse: [
      'Paste customer addresses using one line per recipient (`Name | Street | City, ST ZIP | Country`), or click "Fill 30 Sample Addresses".',
      'Review the live 3-column × 10-row Avery 5160 sheet preview on the right.',
      'Check that long street lines fit comfortably inside each 2.625" × 1" cell.',
      'Click "Download Avery 5160 PDF" and print at 100% Actual Size on 30-up sticker sheets.',
    ],
    formulaAndExample: {
      formula: 'Cell Geometry = 2.625" W × 1.000" H (189 pt × 72 pt) across 3 Columns × 10 Rows',
      explanation:
        'Avery 5160 / 8160 is the North American standard 30-up mailing label template for 8.5" × 11" sheets.',
      workedExample:
        'Pasting 12 pipe-separated customer lines populates rows 1–4 across all 3 columns and exports a ready-to-print Letter PDF.',
    },
    faqs: [
      {
        question: 'What is the separator format for pasting bulk addresses?',
        answer:
          'Separate fields on each line using the pipe character `|`: `Full Name | Street Address | City, State ZIP | Country`.',
      },
      {
        question: 'Does this template also fit Avery 8160, 5260, and Amazon Basics 30-up sheets?',
        answer:
          'Yes. Avery 5160, 8160, 5260, 5960, and standard 1" × 2-5/8" 30-up sheets all share identical cell dimensions and page margins.',
      },
      {
        question: 'Why do my bottom rows drift slightly when printing from Chrome?',
        answer:
          'Make sure Chrome’s print dialog has Margins set to "Default" or "None" and Scale set to "100%" (not "Fit to printable area").',
      },
      {
        question: 'Is buyer address data kept private?',
        answer:
          '100%. The PDF is compiled locally in your browser with jsPDF—nothing is sent to any external server.',
      },
    ],
    relatedSlugs: [
      'fnsku-barcode-30-up-sheet',
      'thermal-label-cropper',
      'invoice-packing-slip-generator',
      'order-tracking-link-generator',
    ],
  },
  {
    number: 12,
    slug: 'wholesale-tiered-discount-calculator',
    name: 'Wholesale / Tiered Bulk Discount Calculator',
    shortDescription:
      'Design B2B quantity discount slabs (10–49, 50–99, 100–499, 500+) while protecting your minimum gross margin.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Layers',
    platforms: ['Shopify B2B', 'Faire', 'Alibaba', 'WooCommerce'],
    tags: ['wholesale pricing', 'quantity tiers', 'b2b margin', 'volume discounts'],
    quickAnswer:
      'Build profitable B2B and volume quantity discount tiers by modeling how percentage discounts at 10+, 50+, 100+, and 500+ units impact unit price, gross margin %, and total slab profit.',
    howToUse: [
      'Enter your baseline MSRP / single-unit retail price and landed unit COGS.',
      'Configure four quantity tiers with sample order quantities and discount percentages.',
      'Review the live wholesale tier schedule showing Unit Price, Tier Revenue, Tier Profit, and Gross Margin %.',
      'Export your B2B pricing schedule to CSV to share with wholesale accounts or upload to Shopify B2B.',
    ],
    formulaAndExample: {
      formula:
        'Tier Margin % = [(MSRP × (1 − Tier Discount %) − Unit COGS) ÷ (MSRP × (1 − Tier Discount %))] × 100',
      explanation:
        'Because COGS stays fixed per unit while unit selling price drops at higher discount tiers, gross margin percentage compresses faster than the headline discount percentage.',
      workedExample:
        'With a $40 MSRP and $12 COGS (70% base margin), offering a 35% discount for 100+ units sets the wholesale unit price to $26.00. Profit is $14.00/unit (53.8% gross margin), generating $1,400 profit on a 100-unit PO.',
    },
    faqs: [
      {
        question: 'What is the standard wholesale discount off MSRP for retail boutiques (Keystone pricing)?',
        answer:
          'Traditional brick-and-mortar retail and platforms like Faire expect 50% off MSRP (Keystone) on case packs, which requires your landed COGS to be under 20%–25% of MSRP.',
      },
      {
        question: 'How do I prevent my highest volume tier from going margin-negative?',
        answer:
          'Your maximum possible discount before losing money is `(MSRP − COGS) ÷ MSRP`. Always keep your deepest volume discount at least 15 percentage points above that floor.',
      },
      {
        question: 'Why offer quantity slabs instead of a flat wholesale price?',
        answer:
          'Tiered slabs incentivize buyers ordering 35 units to bump their cart to 50 units to unlock the next price break.',
      },
      {
        question: 'Can I export the wholesale tier table for my line sheet?',
        answer:
          'Yes. Click "Export Wholesale Tiers CSV" to download the complete slab breakdown.',
      },
    ],
    relatedSlugs: [
      'bundle-pack-pricing-calculator',
      'marketplace-profit-calculator',
      'sale-discount-strikethrough-calculator',
      'eoq-calculator',
    ],
  },
  {
    number: 13,
    slug: 'cart-abandonment-recovery-estimator',
    name: 'Cart Abandonment Recovery Revenue Estimator',
    shortDescription:
      'Estimate recoverable monthly orders, gross revenue lift, and net profit from automated email, SMS, and retargeting flows.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'ShoppingCart',
    platforms: ['Shopify', 'Klaviyo', 'WooCommerce', 'BigCommerce'],
    tags: ['cart abandonment', 'klaviyo roi', 'email recovery', 'conversion lift'],
    quickAnswer:
      'Roughly 70% of e-commerce shopping carts are abandoned before checkout completion. This estimator calculates how many abandoned carts you lose monthly and how much net profit a 5%–15% email/SMS recovery flow adds to your bottom line.',
    howToUse: [
      'Enter your monthly initiated carts/checkouts, current cart abandonment rate %, and Average Order Value (AOV).',
      'Set your expected email/SMS recovery rate % (typically 8%–14%) and average net profit margin %.',
      'Optionally enter any recovery coupon discount % offered in the flow.',
      'View monthly abandoned revenue, recovered order count, gross revenue lift, and annualized net profit impact.',
    ],
    formulaAndExample: {
      formula:
        'Monthly Recovered Revenue = (Monthly Carts × Abandonment %) × Recovery % × [AOV × (1 − Coupon %)]',
      explanation:
        'Multiplying total abandoned checkouts by your sequence recovery rate yields recovered orders; applying post-discount AOV and net margin shows true profit lift.',
      workedExample:
        'With 2,000 monthly carts, 70% abandonment (1,400 abandoned carts), $65 AOV, and a 10% email/SMS recovery rate, you recover 140 orders = $9,100/mo gross revenue ($109,200/year).',
    },
    faqs: [
      {
        question: 'What is a realistic cart abandonment recovery rate for Shopify stores?',
        answer:
          'A well-timed 3-step Klaviyo email + SMS sequence (sent at 1 hour, 24 hours, and 48 hours) typically recovers 8% to 14% of abandoned checkouts.',
      },
      {
        question: 'Should I offer a discount code in my first abandoned cart email?',
        answer:
          'No. Send email #1 at 45–60 minutes as a helpful reminder without a discount; reserve a 10% incentive for email #2 or #3 at 24–48 hours so full-price buyers do not train themselves to abandon carts.',
      },
      {
        question: 'What is the #1 reason shoppers abandon e-commerce checkouts?',
        answer:
          'Unexpected shipping costs and extra fees at the final checkout step account for nearly 48% of cart abandonments.',
      },
      {
        question: 'How does factoring in the recovery coupon affect net profit?',
        answer:
          'A 10% recovery coupon comes directly out of gross margin, which is why the calculator adjusts effective margin before computing net profit lift.',
      },
    ],
    relatedSlugs: [
      'customer-ltv-repeat-calculator',
      'sale-discount-strikethrough-calculator',
      'promo-coupon-bulk-generator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 14,
    slug: 'cod-remittance-loss-calculator',
    name: 'COD (Cash on Delivery) Remittance & Loss Calculator',
    shortDescription:
      'Model Cash-on-Delivery delivery success vs RTO (Return to Origin) shipping losses, courier fees, and tied-up working capital.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Banknote',
    platforms: ['Shopify COD', 'Courier COD', 'Emerging Markets', 'DTC'],
    tags: ['cash on delivery', 'rto loss', 'cod remittance', 'working capital'],
    quickAnswer:
      'For Cash on Delivery (COD) e-commerce operations, failed deliveries (RTO — Return to Origin) destroy margin because you pay forward shipping, return shipping, and ad acquisition cost while collecting $0. This tool computes your net cash remitted and working capital locked in courier settlement cycles.',
    howToUse: [
      'Enter monthly COD orders dispatched, average order value, and unit COGS.',
      'Set your Delivery Success Rate % (the remainder is automatically calculated as RTO %).',
      'Input forward shipping cost, RTO return shipping charge, courier COD collection fee, and remittance settlement delay in days.',
      'Inspect Delivered Revenue, Total RTO Shipping Burn, Net Profit after RTO, and Working Capital Tied Up.',
    ],
    formulaAndExample: {
      formula:
        'Net COD Profit = [Delivered Orders × (AOV − COGS − Forward Ship − COD Fee)] − [RTO Orders × (Forward Ship + RTO Return Ship)]',
      explanation:
        'Assuming RTO units return back to stock intact, each RTO order still burns both forward and return courier freight.',
      workedExample:
        'Out of 1,000 COD orders ($40 AOV, $12 COGS, $3.50 forward ship, $3.00 RTO return ship, $1.00 COD fee) at 78% delivery success: 780 delivered orders earn $18,330 before RTO, while 220 RTO orders burn $1,430 in two-way freight—leaving $16,900 net contribution.',
    },
    faqs: [
      {
        question: 'Why does RTO (Return to Origin) hurt COD sellers so severely?',
        answer:
          'Every failed COD delivery forces the seller to pay courier freight twice (outbound + return) plus the original Meta/TikTok ad CPA required to generate the order, with zero revenue collected.',
      },
      {
        question: 'How is Tied-Up Working Capital calculated?',
        answer:
          'It multiplies daily delivered COD cash collections by your courier’s remittance settlement delay (e.g., 7 to 14 days), showing how much cash sits with the courier at any time.',
      },
      {
        question: 'What strategies reduce COD RTO rates?',
        answer:
          'Automated WhatsApp/SMS order confirmation, address pin-code validation, and offering a small instant discount to convert COD orders to prepaid before dispatch typically cut RTO by 20%–35%.',
      },
      {
        question: 'Are COGS lost on RTO shipments?',
        answer:
          'Usually the sealed parcel returns to your warehouse and can be restocked, though packaging materials and perishable goods may suffer partial damage.',
      },
    ],
    relatedSlugs: [
      'return-refund-loss-calculator',
      'marketplace-profit-calculator',
      'monthly-store-pnl-builder',
      'order-tracking-link-generator',
    ],
  },
  {
    number: 15,
    slug: 'multi-currency-psychological-rounder',
    name: 'Multi-Currency Price Converter & Psychological Rounding Tool',
    shortDescription:
      'Convert USD product prices into EUR, GBP, CAD, AUD, JPY, and PKR with charm psychological endings (.99, .95, .00).',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Coins',
    platforms: ['Shopify Markets', 'Amazon Global', 'Etsy International', 'WooCommerce'],
    tags: ['psychological pricing', 'multi-currency', 'charm pricing', 'shopify markets'],
    quickAnswer:
      'Raw FX conversions produce awkward prices like €27.43 or £23.18 that kill international checkout trust. Convert your base price across 6 major currencies and apply psychological charm rounding (`.99`, `.95`, `.00`, or nearest `5`) while measuring exact margin delta.',
    howToUse: [
      'Enter your base price in USD (or base currency) and optionalFX buffer/padding %.',
      'Select a psychological rounding strategy (`.99 Charm`, `.95 Boutique`, `.00 Luxury Whole`, or `Nearest 5`).',
      'Adjust any custom exchange rate in the live table if desired.',
      'Compare raw converted price vs psychological price and export your international price book as CSV.',
    ],
    formulaAndExample: {
      formula: 'Psychological Price = Math.floor(Base Price × FX Rate × (1 + Buffer %)) + Ending (.99 / .95)',
      explanation:
        'Applies your currency multiplier and safety spread first, then snaps the localized figure to high-converting retail price endings.',
      workedExample:
        'A $29.99 USD product at 0.92 EUR/USD converts to €27.59 raw. Applying `.99` psychological rounding produces €27.99 (+1.45% effective revenue lift).',
    },
    faqs: [
      {
        question: 'Why do awkward decimal prices hurt international conversion rates?',
        answer:
          'When European or UK shoppers see €31.37 instead of €31.95 or €32.00, it immediately signals an unlocalized foreign store with potential surprise customs or FX fees.',
      },
      {
        question: 'When should I use .99 vs .95 vs .00 pricing?',
        answer:
          'Use `.99` for value-driven everyday goods, `.95` for mid-tier DTC lifestyle brands, and `.00` whole numbers for premium/luxury products.',
      },
      {
        question: 'Why add a 2%–3% FX conversion buffer?',
        answer:
          'Shopify Markets and payment processors typically charge a 1.5%–2.0% currency conversion spread when settling foreign currencies back to your domestic bank account.',
      },
      {
        question: 'How are zero-decimal currencies like JPY or high-denomination PKR handled?',
        answer:
          'For high-unit currencies, rounding snaps cleanly to whole numbers or nearest 10/50/100 denominations rather than fractional cents.',
      },
    ],
    relatedSlugs: [
      'sale-discount-strikethrough-calculator',
      'marketplace-fee-comparison',
      'bundle-pack-pricing-calculator',
      'variant-csv-generator',
    ],
  },
  {
    number: 16,
    slug: 'marketplace-fee-comparison',
    name: 'Marketplace Fee Comparison Calculator',
    shortDescription:
      'Compare referral fees, payment fees, net payout, and margin % side-by-side across Amazon, Etsy, eBay, TikTok Shop, and Shopify.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Scale',
    platforms: ['Amazon', 'Etsy', 'eBay', 'TikTok Shop', 'Shopify'],
    tags: ['fee comparison', 'amazon vs shopify', 'etsy vs ebay', 'channel margin'],
    quickAnswer:
      'Enter a single SKU’s selling price, COGS, and shipping cost to see an instant side-by-side profit comparison across Amazon (15% referral), eBay (13.25% + $0.30), Etsy (6.5% + 3% + $0.25), TikTok Shop (6%), and Shopify DTC (2.9% + $0.30).',
    howToUse: [
      'Enter your product selling price, buyer shipping charged, unit COGS, and outbound shipping cost.',
      'Customize the fee percentage assumptions for any of the 5 channels if you sell in a specialized category.',
      'Compare the side-by-side table ranking each platform by Total Channel Fees, Net Profit ($), and Net Margin (%).',
      'Export the multi-channel comparison matrix to CSV.',
    ],
    formulaAndExample: {
      formula: 'Channel Net Payout = Gross Order Value − Channel Referral Fee − Payment Processing Fee',
      explanation:
        'Each channel takes a distinct cut of gross revenue before you pay for product COGS and outbound fulfillment.',
      workedExample:
        'On a $50 item ($14 COGS, $5 shipping): Shopify takes $1.75 in fees ($29.25 net profit), TikTok Shop takes $3.00 ($28.00 net), Etsy takes $4.99 ($26.01 net), eBay takes $6.93 ($24.07 net), and Amazon takes $7.50 ($23.50 net).',
    },
    faqs: [
      {
        question: 'If Shopify fees are only 2.9% + $0.30, why isn’t Shopify always the most profitable channel?',
        answer:
          'Marketplaces like Amazon, Etsy, and eBay charge 10%–15% referral fees because they bring built-in buyer search traffic, whereas on Shopify you must fund your own traffic via Meta/Google Ads or SEO.',
      },
      {
        question: 'Does eBay’s Final Value Fee include payment processing?',
        answer:
          'Yes. Under eBay Managed Payments, the standard ~13.25% + $0.30 Final Value Fee combines both the marketplace referral fee and credit card processing.',
      },
      {
        question: 'What is Amazon’s standard referral fee percentage?',
        answer:
          'Most Amazon categories charge a 15% referral fee on the total selling price (with 8%–12% in select electronics and 17% in apparel).',
      },
      {
        question: 'Can I edit the fee rates in the comparison table?',
        answer:
          'Yes. Every platform row has editable fee percentage inputs so you can match your exact category or Shopify Plus rate.',
      },
    ],
    relatedSlugs: [
      'marketplace-profit-calculator',
      'break-even-roas-calculator',
      'dropshipping-pod-margin-calculator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 17,
    slug: 'safety-stock-reorder-point',
    name: 'Safety Stock & Reorder Point Calculator',
    shortDescription:
      'Prevent FBA and warehouse stockouts by calculating buffer Safety Stock, Reorder Point (ROP), and remaining Days of Cover.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'ShieldAlert',
    platforms: ['Amazon FBA', 'Shopify', '3PL Warehouse', 'Walmart WFS'],
    tags: ['safety stock', 'reorder point', 'inventory planning', 'days of cover', 'stockout'],
    quickAnswer:
      'Avoid costly marketplace rank drops from out-of-stock events by computing your Safety Stock buffer (protecting against demand spikes and supplier delays) and exact Reorder Point (the unit threshold when you must cut your next PO).',
    howToUse: [
      'Enter your Average Daily Unit Sales and Peak/Max Daily Unit Sales.',
      'Input your supplier’s Average Lead Time (days) and Worst-Case Max Lead Time (days).',
      'Enter your Current Available Inventory (units) to check live Days of Cover.',
      'See your Safety Stock buffer, Reorder Point (ROP), and an automatic Reorder Status alert.',
    ],
    formulaAndExample: {
      formula:
        'Safety Stock = (Max Daily Sales × Max Lead Time) − (Avg Daily Sales × Avg Lead Time); ROP = (Avg Daily Sales × Avg Lead Time) + Safety Stock',
      explanation:
        'Safety Stock covers the gap between normal lead-time consumption and worst-case demand surge combined with supplier delay.',
      workedExample:
        'Selling 15 units/day average (25 max) with a 14-day average lead time (20 max): Safety Stock = (25 × 20) − (15 × 14) = 500 − 210 = 290 units. Reorder Point = 210 + 290 = 500 units.',
    },
    faqs: [
      {
        question: 'Why do stockouts hurt Amazon FBA and TikTok Shop listings so badly?',
        answer:
          'When a listing hits zero inventory, its sales velocity and conversion history freeze, causing organic keyword rank to plummet while competitors capture your daily buyers.',
      },
      {
        question: 'Should Lead Time include freight forwarder and FBA receiving check-in days?',
        answer:
          'Yes. Total Lead Time must span from the day you wire the supplier deposit until the day units are checked into fulfillment centers and available for customer purchase.',
      },
      {
        question: 'What if I ignore severe Q4/Black Friday outliers when entering Max Daily Sales?',
        answer:
          'For normal year-round replenishments, use your 90th–95th percentile non-holiday daily sales so you do not over-stock slow buffer inventory in Q1–Q3.',
      },
      {
        question: 'How does Reorder Point connect to Economic Order Quantity (EOQ)?',
        answer:
          'Reorder Point tells you *when* to place an order (at X units remaining), while EOQ tells you *how many* units to order on that PO.',
      },
    ],
    relatedSlugs: [
      'eoq-calculator',
      'pallet-carton-fit-estimator',
      'wholesale-tiered-discount-calculator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 18,
    slug: 'eoq-calculator',
    name: 'Economic Order Quantity (EOQ) Calculator',
    shortDescription:
      'Find the optimal purchase order batch size that minimizes combined annual supplier ordering costs and warehouse storage fees.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'Boxes',
    platforms: ['Amazon FBA', 'Shopify', '3PL', 'Wholesale Supply Chain'],
    tags: ['eoq', 'economic order quantity', 'inventory holding cost', 'purchase order'],
    quickAnswer:
      'The Wilson Economic Order Quantity (EOQ) formula calculates the mathematically optimal number of units to order per supplier PO so that your annual freight/setup fees and annual warehouse storage/holding costs reach their lowest combined total.',
    howToUse: [
      'Enter your forecasted Annual Demand in units (e.g., 5,000 units/year).',
      'Enter your Fixed Setup / Freight Cost per Purchase Order ($).',
      'Input your Annual Holding Cost per Unit ($/unit/year for storage + cost of capital).',
      'Review optimal EOQ Batch Size, Orders Per Year, Cycle Days Between Orders, and Total Annual Inventory Cost.',
    ],
    formulaAndExample: {
      formula: 'EOQ = √[(2 × Annual Demand × Order Setup Cost) ÷ Annual Holding Cost per Unit]',
      explanation:
        'At the EOQ equilibrium point, annual ordering setup costs exactly equal annual inventory holding costs.',
      workedExample:
        'With 5,000 units annual demand, $120 fixed cost per PO, and $3.00/unit annual holding cost: EOQ = √[(2 × 5,000 × 120) ÷ 3] = √400,000 = 632 units per order (~7.9 orders/year, every 46 days).',
    },
    faqs: [
      {
        question: 'How do I estimate Annual Holding Cost per Unit?',
        answer:
          'Multiply your unit COGS by 20%–30% (covering warehouse/FBA storage fees, insurance, and capital opportunity cost). For a $10 COGS item at 25% carrying rate, annual holding cost is $2.50/unit.',
      },
      {
        question: 'What counts inside Fixed Order Setup Cost?',
        answer:
          'Include per-shipment customs brokerage fees, wire transfer charges, inspection fees, and base drayage/freight booking fees that apply regardless of unit count.',
      },
      {
        question: 'What if my supplier’s MOQ (Minimum Order Quantity) is higher than my EOQ?',
        answer:
          'If supplier MOQ exceeds EOQ, compare the higher holding cost of ordering the MOQ against negotiating a split shipment or consolidating multiple SKUs in the same container.',
      },
      {
        question: 'How often should I recalculate EOQ?',
        answer:
          'Recalculate quarterly or whenever freight rates, FBA storage fees, or unit sales velocity shift by more than 20%.',
      },
    ],
    relatedSlugs: [
      'safety-stock-reorder-point',
      'wholesale-tiered-discount-calculator',
      'pallet-carton-fit-estimator',
      'shipping-box-dim-calculator',
    ],
  },
  {
    number: 19,
    slug: 'sku-barcode-prefix-generator',
    name: 'Product SKU & Barcode Prefix Generator',
    shortDescription:
      'Batch-generate structured SKUs alongside valid 12-digit UPC-A and 13-digit EAN-13 barcode numbers with Modulo-10 check digits.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'Hash',
    platforms: ['Shopify', 'Amazon', 'Walmart', 'POS Systems'],
    tags: ['sku generator', 'upc check digit', 'ean-13', 'gs1 prefix', 'barcode table'],
    quickAnswer:
      'Create a clean batch of human-readable SKUs (Category-Brand-Variant-Sequence) paired with mathematically valid 12-digit UPC-A and 13-digit EAN-13 barcode identifiers (complete with computed Modulo-10 check digits) ready for CSV export.',
    howToUse: [
      'Enter your Category Code (e.g., `APR`), Brand Code (`SKT`), Variant/Attribute Code (`BLK`), and GS1/Company numeric prefix.',
      'Set your starting sequence number and batch size (up to 100 rows).',
      'Inspect the live table containing structured SKUs, 12-digit UPC-A codes, and 13-digit EAN-13 codes.',
      'Copy the list or click "Export SKU & Barcode CSV" to import into your inventory software.',
    ],
    formulaAndExample: {
      formula: 'UPC-A Check Digit = (10 − [(3 × ∑Odd Positions + ∑Even Positions) mod 10]) mod 10',
      explanation:
        'Standard GS1 retail scanners verify the 12th digit of a UPC-A (or 13th digit of an EAN-13) using the weighted Modulo-10 checksum algorithm.',
      workedExample:
        'For 11-digit payload `03600029145`, odd-position digits sum to 13 (×3 = 39) and even-position digits sum to 19 (total = 58). The next multiple of 10 is 60, so the check digit is `2` → `036000291452`.',
    },
    faqs: [
      {
        question: 'Can I use generated internal UPC/EAN codes for my own warehouse and Shopify POS?',
        answer:
          'Yes! For internal warehouse scanning, 3PL receiving, and Shopify POS, any valid Modulo-10 UPC-A or EAN-13 works immediately. For Brand Registry listings on Amazon/Walmart, apply your licensed GS1 company prefix in the prefix box.',
      },
      {
        question: 'What makes a good e-commerce SKU naming architecture?',
        answer:
          'Keep SKUs between 8 and 16 uppercase alphanumeric characters ordered from broad to specific (`CATEGORY-BRAND-ATTR-SEQ`), and avoid letters `O` and `I` next to zeros and ones.',
      },
      {
        question: 'Why do barcode scanners reject 12-digit numbers typed at random?',
        answer:
          'Hardware laser and 2D scanners validate the final Modulo-10 check digit on every scan; if the 12th digit does not match the checksum formula, the scanner refuses to read the code.',
      },
      {
        question: 'Can I feed these SKUs into the 30-Up Barcode Label Sheet Generator?',
        answer:
          'Yes. Copy any generated SKU or barcode number directly into the 30-Up FNSKU/Barcode Sheet Generator to print physical sticker sheets.',
      },
    ],
    relatedSlugs: [
      'fnsku-barcode-30-up-sheet',
      'variant-csv-generator',
      'bulk-image-renamer-exif-stripper',
      'promo-coupon-bulk-generator',
    ],
  },
  {
    number: 20,
    slug: 'seo-meta-pixel-char-checker',
    name: 'SEO Meta Title & Description Pixel/Char Checker for Products',
    shortDescription:
      'Measure exact HTML5 Canvas pixel width and character length for product SEO titles & meta descriptions with live Google SERP preview.',
    category: 'Listing & SEO',
    categorySlug: 'listing-seo',
    iconName: 'Search',
    platforms: ['Google Search', 'Shopify SEO', 'WooCommerce', 'BigCommerce'],
    tags: ['serp preview', 'meta title pixel width', 'meta description', 'ecommerce seo'],
    quickAnswer:
      'Google truncates search result titles by pixel width (~580px in Arial 20px), not just character count—meaning wide letters like "W" and "M" cut off earlier than narrow letters. Measure exact pixel widths via HTML5 Canvas `measureText` and preview desktop/mobile Google product rich snippets.',
    howToUse: [
      'Enter your Product Page SEO Title, Store URL slug, Meta Description, Price, and Review Rating.',
      'Watch both Character Count and live Canvas Pixel Width bars update as you type.',
      'Toggle between Desktop and Mobile Google SERP snippet previews with Product Schema stars and price badge.',
      'Copy the optimized `<title>` and `<meta name="description">` HTML tags in one click.',
    ],
    formulaAndExample: {
      formula: 'Title Limit ≤ 580 px (~60 chars) | Description Limit ≤ 920 px (~155 chars)',
      explanation:
        'Using the browser’s native 2D canvas font renderer (`20px Arial` for titles, `14px Arial` for descriptions), the tool measures exact rendered pixel width.',
      workedExample:
        'A 56-character title measuring 512px fits cleanly inside Google’s 580px container without an ellipsis (`...`), displaying your brand name and value prop intact.',
    },
    faqs: [
      {
        question: 'Why does Google use pixel width instead of a fixed 60-character limit?',
        answer:
          'Google’s SERP container is fixed at roughly 600px wide. In proportional sans-serif fonts, 60 uppercase "W" characters overflow the container, while 68 lowercase "i" and "l" characters fit easily.',
      },
      {
        question: 'What should every e-commerce product Meta Title include?',
        answer:
          'Follow the high-CTR structure: `[Primary Product Keyword] – [Key Material/Benefit or Size] | [Brand Name]`.',
      },
      {
        question: 'Do price and star ratings appear in Google organic search results?',
        answer:
          'Yes, when your Shopify or WooCommerce product template outputs valid `Product` JSON-LD schema with `offers` and `aggregateRating`.',
      },
      {
        question: 'Does the Meta Description directly affect Google keyword ranking?',
        answer:
          'While not a direct ranking weight, a compelling meta description with shipping/warranty perks boosts organic Click-Through Rate (CTR), which indirectly improves search performance.',
      },
    ],
    relatedSlugs: [
      'listing-title-bullet-checker',
      'banned-words-checker',
      'bulk-image-renamer-exif-stripper',
      'refund-exchange-policy-generator',
    ],
  },
  {
    number: 21,
    slug: 'banned-words-checker',
    name: 'Banned / Trigger Words Checker for Product Listings',
    shortDescription:
      'Scan product titles, bullets, and descriptions for restricted medical claims, pesticide triggers, superlatives, and URL violations.',
    category: 'Listing & SEO',
    categorySlug: 'listing-seo',
    iconName: 'AlertTriangle',
    platforms: ['Amazon', 'TikTok Shop', 'Etsy', 'eBay', 'Meta Ads'],
    tags: ['banned words', 'amazon pesticide flag', 'listing suppression', 'policy compliance'],
    quickAnswer:
      'Automated marketplace compliance bots routinely suppress listings that contain restricted FIFRA pesticide words (`antibacterial`, `antimicrobial`), unverified FDA medical claims (`cure`, `heals`), prohibited badges (`best seller`), or external links. Scan your copy and replace risky phrases with safe alternatives.',
    howToUse: [
      'Paste your complete product title, 5 bullet points, and description into the scanner.',
      'Review the instant Compliance Risk Score and categorized table of detected trigger phrases.',
      'Read why each flagged term triggers marketplace bots and review the compliant replacement suggestion.',
      'Click "Auto-Replace Flagged Terms" to sanitize your copy or copy the clean text.',
    ],
    formulaAndExample: {
      formula: 'Compliance Scan = Case-Insensitive Token & Phrase Matching against 4 Policy Risk Categories',
      explanation:
        'Flags Medical/Health claims, FIFRA Pesticide triggers, Superlative/Guarantee claims, Promotional hype, and External URL directing.',
      workedExample:
        'Scanning "Miracle antibacterial bamboo cutting board with 100% guaranteed cure" flags `miracle`, `antibacterial`, `100% guaranteed`, and `cure`, offering policy-safe replacements.',
    },
    faqs: [
      {
        question: 'Why did Amazon flag my kitchen or apparel product as a restricted pesticide?',
        answer:
          'Words like `antibacterial`, `antimicrobial`, `anti-fungal`, `sanitizing`, or `repels insects` trigger Amazon’s automated FIFRA pesticide bot unless you hold an EPA registration number.',
      },
      {
        question: 'Are words like "Best Seller" or "Free Shipping" banned in Amazon bullet points?',
        answer:
          'Yes. Amazon prohibits subjective rank claims ("Best Seller", "#1 Rated") and time-sensitive fulfillment promotions ("Free Shipping", "On Sale Now") inside permanent catalog text.',
      },
      {
        question: 'Can one flagged word really get a listing suppressed?',
        answer:
          'Yes. Automated compliance crawlers scan catalog updates within minutes and can dog-page (suppress) an active ASIN until the offending token is removed.',
      },
      {
        question: 'Does the "Auto-Replace" button fix all detected trigger phrases?',
        answer:
          'Yes. Clicking "Auto-Replace Flagged Terms" substitutes every matched trigger phrase with its recommended compliant wording.',
      },
    ],
    relatedSlugs: [
      'listing-title-bullet-checker',
      'seo-meta-pixel-char-checker',
      'refund-exchange-policy-generator',
      'marketplace-profit-calculator',
    ],
  },
  {
    number: 22,
    slug: 'shipping-box-dim-calculator',
    name: 'Shipping Box Dimensional Weight (DIM) Calculator',
    shortDescription:
      'Calculate carrier Dimensional Weight (UPS/FedEx 139, USPS 166, DHL 5000) and compare against actual scale weight.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Box',
    platforms: ['UPS', 'FedEx', 'USPS', 'DHL Express', 'Amazon FBA'],
    tags: ['dim weight', 'dimensional divisor 139', 'divisor 166', 'billable weight'],
    quickAnswer:
      'Carriers charge by whichever is greater: your package’s Actual Scale Weight or its Dimensional (DIM) Weight (`L × W × H ÷ Divisor`). Use this calculator to compare divisors `139` (UPS/FedEx daily), `166` (USPS Ground/Priority), and `5000` (Metric cm) and see how trimming 1–2 inches off box height cuts shipping costs.',
    howToUse: [
      'Select your unit system (Inches / lbs or Centimeters / kg) and carrier divisor preset (139, 166, 5000, or Custom).',
      'Enter your shipping carton Length, Width, Height, and Actual Scale Weight.',
      'See Cubic Volume, calculated DIM Weight, final Billable Weight, and whether you are being penalized for excess box air.',
      'Check the All-Carriers Divisor Comparison table below the result.',
    ],
    formulaAndExample: {
      formula: 'DIM Weight = ⌈(Length × Width × Height) ÷ Carrier Divisor⌉ | Billable Weight = max(Actual, DIM)',
      explanation:
        'Carriers divide cubic volume by their volumetric factor (139 in³/lb for UPS/FedEx commercial, 166 in³/lb for USPS over 1 cubic foot) to price bulky lightweight boxes.',
      workedExample:
        'An 18" × 14" × 12" carton (3,024 in³) weighing 10 lbs on the scale has a UPS/FedEx DIM weight of 3,024 ÷ 139 = 21.8 lbs. You are billed at the 22 lb rate—paying for 12 lbs of empty air.',
    },
    faqs: [
      {
        question: 'When does USPS apply its 166 dimensional weight divisor?',
        answer:
          'USPS applies the 166 DIM divisor to Ground Advantage and Priority Mail packages that exceed 1 cubic foot (1,728 cubic inches). Packages under 1,728 cubic inches are billed by actual weight (or Cubic tier).',
      },
      {
        question: 'What is the difference between a 139 divisor and a 166 divisor?',
        answer:
          'A smaller divisor produces a higher billable weight. A 3,024 in³ box equals 21.8 lbs at divisor 139 (UPS/FedEx) versus 18.2 lbs at divisor 166 (USPS)—a 4 lb billing difference.',
      },
      {
        question: 'How do I calculate DIM weight in centimeters and kilograms?',
        answer:
          'Multiply `L (cm) × W (cm) × H (cm)` and divide by `5,000` (standard DHL/FedEx international metric divisor) to get DIM weight in kilograms.',
      },
      {
        question: 'What is the easiest way to avoid DIM weight penalties?',
        answer:
          'Use multi-depth scored corrugated boxes that can be folded down to match product height, or switch soft goods from boxes to poly mailers.',
      },
    ],
    relatedSlugs: [
      'pallet-carton-fit-estimator',
      'thermal-label-cropper',
      'bundle-pack-pricing-calculator',
      'eoq-calculator',
    ],
  },
  {
    number: 23,
    slug: 'pallet-carton-fit-estimator',
    name: 'Pallet / Carton Fit & Stack Estimator',
    shortDescription:
      'Calculate master cartons per layer (Ti), vertical layers (Hi), total pallet capacity, cargo weight, and cube utilization %.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Container',
    platforms: ['Amazon FBA LTL', '3PL Freight', 'Ocean Container', 'Walmart WFS'],
    tags: ['pallet calculator', 'ti hi', 'master carton', 'ltl freight', 'gma pallet'],
    quickAnswer:
      'Plan LTL pallet shipments and Amazon FBA warehouse deliveries by calculating how many master cartons fit per layer (Ti), how many layers stack vertically within height limits (Hi), whether weight or height caps your load first, and total cubic utilization.',
    howToUse: [
      'Enter your Master Carton Length, Width, Height (inches), and gross weight (lbs).',
      'Select a pallet footprint preset (48"×40" Standard GMA, 48"×42", or 47.2"×31.5" Euro) and max stack height/weight.',
      'Review Cartons Per Layer (Ti), Max Layers (Hi), Total Stackable Cartons, and Total Cargo Weight.',
      'Inspect the visual top-down pallet layer footprint diagram.',
    ],
    formulaAndExample: {
      formula: 'Total Cartons = min(CartonsPerLayer_Ti × MaxLayers_Hi, ⌊MaxPalletWeight ÷ CartonWeight⌋)',
      explanation:
        'Tests both 0° and 90° carton orientations on the pallet deck to maximize Ti, multiplies by vertical layers Hi, and caps total boxes against maximum gross weight.',
      workedExample:
        'With 16"×12"×12" cartons (25 lbs each) on a 48"×40" pallet (60" max cargo height, 1,500 lb max weight): 9 cartons fit per layer × 5 layers = 45 cartons by geometry (1,125 lbs total, well under the 1,500 lb weight cap).',
    },
    faqs: [
      {
        question: 'What is Amazon FBA’s standard pallet size and height limit in the US?',
        answer:
          'Amazon FBA US requires 48" × 40" 4-way wooden GMA Grade B or higher pallets, with a maximum total height of 72 inches (including the ~6" wooden pallet deck, leaving ~66" for cargo) and 1,500 lbs maximum gross weight.',
      },
      {
        question: 'What does Ti × Hi mean in warehouse logistics?',
        answer:
          '`Ti` (Tie) is the number of master cartons arranged on a single horizontal layer, and `Hi` (High) is the number of vertical layers stacked on the pallet.',
      },
      {
        question: 'Should master cartons overhang the edge of a 48" × 40" pallet?',
        answer:
          'Never. Even a 1-inch overhang reduces carton compression strength by over 30% and will be rejected at Amazon FBA and commercial 3PL receiving docks.',
      },
      {
        question: 'Does the calculator check rotated carton orientations?',
        answer:
          'Yes. It evaluates both Length-along-Length and Width-along-Length orientations to find the highest Carton Per Layer count.',
      },
    ],
    relatedSlugs: [
      'shipping-box-dim-calculator',
      'eoq-calculator',
      'safety-stock-reorder-point',
      'fnsku-barcode-30-up-sheet',
    ],
  },
  {
    number: 24,
    slug: 'sale-discount-strikethrough-calculator',
    name: 'Sale Discount & Strike-Through Price Calculator',
    shortDescription:
      'Bidirectionally calculate Compare-At Price, Sale Price, Discount %, Dollar Savings, and ready-to-paste promotional badge copy.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Tag',
    platforms: ['Shopify', 'Amazon Deals', 'Etsy Sales', 'TikTok Shop'],
    tags: ['compare at price', 'strikethrough price', 'discount percentage', 'sale badge'],
    quickAnswer:
      'Whether you know your desired Discount % and need the Sale Price, or have a target Sale Price and need the Compare-At Price, this tool computes exact savings, remaining post-sale margin, and high-converting promotional badge copy (`SAVE 25%`, `SAVE $15.00`).',
    howToUse: [
      'Select your calculation mode: Calculate Sale Price from Discount % OR Calculate Discount % from Sale Price.',
      'Enter your Original (Compare-At) Price, Discount % or Sale Price, and unit COGS.',
      'Preview the live storefront Strike-Through Price Card and remaining post-sale gross profit.',
      'Copy formatted promotional badge snippets (`SAVE 25%`, `NOW $29.99 (WAS $39.99)`) in one click.',
    ],
    formulaAndExample: {
      formula:
        'Sale Price = Original × (1 − Discount %) | Discount % = [(Original − Sale) ÷ Original] × 100',
      explanation:
        'Computes both percentage and absolute dollar savings alongside the required volume increase needed to match pre-sale gross profit dollars.',
      workedExample:
        'Marking a $48.00 item ($14.00 COGS) down by 25% yields a $36.00 Sale Price ($12.00 savings). Post-sale gross profit is $22.00/unit (61.1% margin) versus $34.00 pre-sale.',
    },
    faqs: [
      {
        question: 'What is the "Rule of 100" for choosing between % Off and $ Off badges?',
        answer:
          'Consumer psychology research (Jonah Berger’s Rule of 100) shows that for items under $100, percentage discounts (`25% OFF` on a $40 item) feel larger than dollar discounts (`$10 OFF`), while for items over $100, dollar savings (`SAVE $75` on a $300 item) convert better.',
      },
      {
        question: 'How do I set up strike-through pricing on Shopify?',
        answer:
          'In Shopify product admin, put the discounted selling price in the `Price` field and the original higher price in the `Compare-at price` field.',
      },
      {
        question: 'What does Amazon require to display a strike-through List Price or Was Price?',
        answer:
          'Amazon validates your strike-through reference price against your 90-day median selling price history to comply with FTC deceptive pricing rules.',
      },
      {
        question: 'How many extra units must I sell to make up for a 20% discount?',
        answer:
          'Check the "Required Volume Lift to Break Even" metric in the results panel, which divides your original unit margin by your discounted unit margin.',
      },
    ],
    relatedSlugs: [
      'bundle-pack-pricing-calculator',
      'promo-coupon-bulk-generator',
      'multi-currency-psychological-rounder',
      'wholesale-tiered-discount-calculator',
    ],
  },
  {
    number: 25,
    slug: 'customer-ltv-repeat-calculator',
    name: 'Customer Lifetime Value (LTV) & Repeat Purchase Calculator',
    shortDescription:
      'Calculate Gross Revenue LTV, Gross Profit LTV, and 3:1 LTV:CAC acquisition benchmarks from AOV, purchase frequency, and lifespan.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Users',
    platforms: ['Shopify', 'Recharge Subscriptions', 'Amazon Subscribe & Save', 'DTC'],
    tags: ['customer ltv', 'clv', 'ltv to cac ratio', 'repeat purchase rate', 'retention'],
    quickAnswer:
      'Brands that only bid based on first-order profit get outbid by competitors who know their Customer Lifetime Value (LTV). Calculate Gross Revenue LTV, Net Contribution Profit LTV, and your healthy 3:1 LTV:CAC Customer Acquisition Cost ceiling.',
    howToUse: [
      'Enter your store’s Average Order Value (AOV) and Gross Contribution Margin %.',
      'Input average Purchase Frequency (orders per customer per year) and average Customer Lifespan (years).',
      'Enter your current Customer Acquisition Cost (CAC) to evaluate your live LTV:CAC ratio.',
      'Compare First-Order Profit vs Total Lifetime Profit and recommended Max CAC targets.',
    ],
    formulaAndExample: {
      formula:
        'Gross Revenue LTV = AOV × Purchase Frequency × Lifespan | Profit LTV = Gross LTV × Gross Margin %',
      explanation:
        'Always benchmark your Customer Acquisition Cost against Gross Profit LTV (not raw revenue LTV) so COGS and fulfillment costs are accounted for.',
      workedExample:
        'With a $55 AOV, 65% gross margin, 2.4 orders/year, and a 2-year lifespan: Gross Revenue LTV is $264.00 and Gross Profit LTV is $171.60. At the gold-standard 3:1 Profit LTV:CAC ratio, your target CAC is $57.20.',
    },
    faqs: [
      {
        question: 'Should LTV:CAC ratio be calculated using Revenue LTV or Gross Profit LTV?',
        answer:
          'Always use Gross Profit LTV. A 3:1 ratio on raw revenue when you have a 30% gross margin means your ad spend consumes 100% of your lifetime gross profit.',
      },
      {
        question: 'What is a healthy LTV:CAC benchmark for DTC e-commerce brands?',
        answer:
          'A 3:1 Profit LTV:CAC ratio (recovering CAC within 60–90 days and generating 3x lifetime contribution profit) is the standard benchmark for healthy, scalable DTC growth.',
      },
      {
        question: 'How can I increase Purchase Frequency without spending more on ads?',
        answer:
          'Implement post-purchase replenishment email/SMS flows, loyalty store credit, bundle upsells, and Subscribe & Save options timed to your product’s consumption cycle.',
      },
      {
        question: 'When is it safe to acquire customers at a break-even first order?',
        answer:
          'When your 60-day and 90-day cohort repeat purchase rates are proven and you have sufficient cash flow to bridge the payback window.',
      },
    ],
    relatedSlugs: [
      'break-even-roas-calculator',
      'cart-abandonment-recovery-estimator',
      'bundle-pack-pricing-calculator',
      'monthly-store-pnl-builder',
    ],
  },
  {
    number: 26,
    slug: 'order-tracking-link-generator',
    name: 'Order Tracking Link Generator (Bulk)',
    shortDescription:
      'Convert bulk tracking numbers into direct clickable tracking URLs for USPS, UPS, FedEx, DHL Express, Royal Mail, or Custom templates.',
    category: 'Shipping & Labels',
    categorySlug: 'shipping-labels',
    iconName: 'Truck',
    platforms: ['USPS', 'UPS', 'FedEx', 'DHL Express', 'Royal Mail'],
    tags: ['tracking links', 'bulk tracking url', 'usps tracking', 'ups fedex links'],
    quickAnswer:
      'Paste a column of raw courier tracking numbers (one per line) and select your carrier to instantly generate direct, clickable tracking URLs ready to paste into customer emails, Shopify fulfillment CSVs, or support tickets.',
    howToUse: [
      'Select your shipping carrier (`USPS`, `UPS`, `FedEx`, `DHL Express`, `Royal Mail`, or `Custom URL Template`).',
      'Paste your tracking numbers (one per line) into the input box.',
      'Preview the live table with clickable carrier tracking URLs.',
      'Click "Copy All Links", "Download CSV", or "Download TXT" to export.',
    ],
    formulaAndExample: {
      formula: 'Tracking URL = CarrierEndpointPrefix + encodeURIComponent(CleanTrackingNumber)',
      explanation:
        'Strips accidental whitespace from each line and injects the tracking ID into the official carrier deep-link query string.',
      workedExample:
        'USPS tracking ID `9405511899562841772109` becomes `https://tools.usps.com/go/TrackConfirmAction?tLabels=9405511899562841772109`.',
    },
    faqs: [
      {
        question: 'Why send direct tracking URLs instead of plain tracking numbers?',
        answer:
          'Customers who receive a one-click tracking link are 60% less likely to open "Where Is My Order?" (WISMO) customer support tickets.',
      },
      {
        question: 'How does the Custom URL Template option work?',
        answer:
          'Select "Custom URL Template" and enter any regional courier URL containing `{tracking}` (for example, `https://track.aftership.com/{tracking}`).',
      },
      {
        question: 'Does the tool remove spaces inside pasted USPS tracking numbers?',
        answer:
          'Yes. Spaces and stray dashes inside pasted tracking strings are cleaned automatically so the carrier URL never breaks.',
      },
      {
        question: 'How many tracking numbers can I convert at once?',
        answer:
          'Because conversion runs purely in local JavaScript memory, you can paste hundreds or thousands of tracking numbers with zero lag.',
      },
    ],
    relatedSlugs: [
      'thermal-label-cropper',
      'invoice-packing-slip-generator',
      'avery-5160-address-label-sheet',
      'shipping-box-dim-calculator',
    ],
  },
  {
    number: 27,
    slug: 'refund-exchange-policy-generator',
    name: 'Refund / Exchange Policy Text Generator',
    shortDescription:
      'Generate clear, conversion-friendly store Return, Refund & Exchange Policy text tailored to your return window and shipping rules.',
    category: 'Listing & SEO',
    categorySlug: 'listing-seo',
    iconName: 'FileCheck',
    platforms: ['Shopify', 'WooCommerce', 'Etsy', 'Google Merchant Center'],
    tags: ['return policy generator', 'refund policy', 'google merchant center', 'store trust'],
    quickAnswer:
      'Configure your store name, return window (14/30/60/90 days), item condition rules, return shipping payer, restocking fee %, and exchange workflow to generate a structured, Google Merchant Center-compliant Return & Refund Policy ready to copy or download as `.txt`.',
    howToUse: [
      'Enter your Store Name, Support Email, and Return Processing Address.',
      'Select your Return Window (e.g., 30 days), Return Shipping Payer (Customer vs Free Prepaid Label), and Restocking Fee %.',
      'Toggle exchange eligibility and non-returnable categories (final sale, gift cards, personal care).',
      'Copy the generated policy text or click "Download Policy (.txt)" for your Shopify Legal settings.',
    ],
    formulaAndExample: {
      formula: 'Structured Policy = Eligibility Window + Condition Rules + Return Postage + Refund Timeline + Exceptions',
      explanation:
        'Google Merchant Center and payment processors require explicit disclosure of return window days, return shipping cost responsibility, restocking fees, and refund turnaround time.',
      workedExample:
        'Configuring a 30-day window with free exchanges and a $0 restocking fee produces a 6-section policy ready for `/policies/refund-policy`.',
    },
    faqs: [
      {
        question: 'Why does Google Merchant Center suspend stores over Return Policy pages?',
        answer:
          'Google Shopping requires your footer Return Policy to clearly state the exact return window in days, how customers initiate a return, who pays return shipping, and any restocking fees.',
      },
      {
        question: 'How can I encourage exchanges over refunds in my policy?',
        answer:
          'Waive return shipping label fees when a customer selects an instant size/color exchange or store credit, while deducting a flat label fee on cash refunds.',
      },
      {
        question: 'Where do I paste this policy in Shopify?',
        answer:
          'In Shopify Admin, go to `Settings → Policies → Return and refund policy` and paste the generated text.',
      },
      {
        question: 'Should I disclose final-sale and hygiene exclusions clearly?',
        answer:
          'Yes. Explicit non-returnable item clauses protect you during credit card chargeback disputes.',
      },
    ],
    relatedSlugs: [
      'return-refund-loss-calculator',
      'invoice-packing-slip-generator',
      'banned-words-checker',
      'seo-meta-pixel-char-checker',
    ],
  },
  {
    number: 28,
    slug: 'dropshipping-pod-margin-calculator',
    name: 'Dropshipping / Print-on-Demand Net Margin Calculator',
    shortDescription:
      'Calculate true per-order net profit for Printful, Printify, Gelato, CJdropshipping, or AliExpress SKUs after base cost, print fees, and ads.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'Shirt',
    platforms: ['Printful', 'Printify', 'Gelato', 'Shopify Dropshipping', 'Etsy POD'],
    tags: ['print on demand', 'dropshipping margin', 'printful calculator', 'printify profit'],
    quickAnswer:
      'Print-on-Demand (POD) and dropshipping margins get squeezed when sellers forget to combine base blank cost, extra print placement fees, supplier shipping, platform/payment fees, and ad CPA. Model your complete unit economics and find your Break-Even Ad Spend per unit.',
    howToUse: [
      'Enter your retail selling price and shipping fee charged to the customer.',
      'Input the supplier’s Base Item/Blank Cost, Print/Customization Fee (front + back/sleeve), and Supplier Shipping charge.',
      'Enter your platform/payment processing fee % + fixed fee and average Ad Spend (CPA) per order.',
      'Review Net Profit per Order, Net Margin %, and Maximum Break-Even Ad Spend.',
    ],
    formulaAndExample: {
      formula:
        'Net Profit = (Retail Price + Buyer Ship) − Blank Cost − Print Fee − Supplier Ship − Platform Fees − Ad CPA',
      explanation:
        'Shows both Pre-Ad Contribution Margin (your maximum allowable CPA) and Post-Ad Net Profit.',
      workedExample:
        'Selling a POD hoodie for $49.99 + $4.99 buyer shipping ($54.98 gross) with an $18.50 blank cost, $4.50 back-print fee, $6.99 Printify shipping, 8% platform fees ($4.40), and $10.00 ad CPA leaves $10.59 net profit per hoodie (19.3% net margin).',
    },
    faqs: [
      {
        question: 'What is a healthy pre-ad profit margin for Print-on-Demand products?',
        answer:
          'Aim for at least a 40%–50% pre-ad contribution margin (around $15–$25 contribution on apparel/wall art) so you have enough buffer to run Etsy Ads or Meta traffic.',
      },
      {
        question: 'Why do extra print placements (sleeve or back print) hurt POD profitability?',
        answer:
          'Most POD providers charge $4.00–$6.50 for each additional print area. Unless customers are willing to pay $10–$12 more at retail, extra placements reduce net margin.',
      },
      {
        question: 'Should I charge separate shipping or bake shipping into the POD retail price?',
        answer:
          'Use the calculator to test both: raising retail price by $5 and offering "Free Shipping" often improves checkout conversion without changing gross revenue.',
      },
      {
        question: 'Does this work for CJdropshipping and Zendrop products too?',
        answer:
          'Yes. Set Print/Customization Fee to $0 (or your custom branding insert fee) and enter your agent’s product + ePacket/YunExpress shipping quote.',
      },
    ],
    relatedSlugs: [
      'marketplace-profit-calculator',
      'break-even-roas-calculator',
      'marketplace-fee-comparison',
      'return-refund-loss-calculator',
    ],
  },
  {
    number: 29,
    slug: 'promo-coupon-bulk-generator',
    name: 'Promo / Coupon Code Bulk Generator',
    shortDescription:
      'Generate up to 1,000 unique, collision-checked alphanumeric promo codes (with ambiguous 0/O/1/I filtering) and export to CSV or TXT.',
    category: 'Catalog & CSV',
    categorySlug: 'catalog-csv',
    iconName: 'Ticket',
    platforms: ['Shopify Discounts', 'Amazon Promo Codes', 'WooCommerce', 'Klaviyo'],
    tags: ['coupon generator', 'bulk promo codes', 'unique discount codes', 'vip codes'],
    quickAnswer:
      'Mint up to 1,000 cryptographically unique promotional coupon codes formatted with your custom prefix (e.g., `VIP-`), suffix, and length—automatically excluding confusing lookalike characters (`0`, `O`, `1`, `I`) so customers never mistype codes at checkout.',
    howToUse: [
      'Enter an optional Prefix (e.g., `VIP`), Suffix (e.g., `25`), Separator (`-`), and random character length.',
      'Keep "Exclude Ambiguous Characters (0, O, 1, I)" enabled for typo-free customer entry.',
      'Choose how many unique codes to generate (from 10 up to 1,000) and click "Regenerate Batch".',
      'Preview the deduplicated batch and click "Download CSV" or "Download TXT".',
    ],
    formulaAndExample: {
      formula: 'Entropy Pool = 32 Unambiguous Characters ^ Length (e.g., 32^8 = 1.09 Trillion Combinations)',
      explanation:
        'Uses a Set-enforced uniqueness check across the unambiguous alphabet `23456789ABCDEFGHJKLMNPQRSTUVWXYZ` so zero duplicate codes can ever appear in your export.',
      workedExample:
        'Prefix `WELCOME`, separator `-`, length `6`, and suffix `15` generates unique codes like `WELCOME-8K4M9P-15`.',
    },
    faqs: [
      {
        question: 'Why should single-use unique coupon codes be used instead of a generic code like WELCOME10?',
        answer:
          'Browser coupon extensions (Honey, Capital One Shopping) scrape generic codes and leak them to every full-price visitor. Unique single-use codes prevent coupon leakage.',
      },
      {
        question: 'Why exclude 0, O, 1, and I from promo codes?',
        answer:
          'In many email and mobile fonts, uppercase `O` looks identical to zero `0`, and uppercase `I` looks identical to one `1`, causing checkout frustration and abandoned carts.',
      },
      {
        question: 'Are the generated codes guaranteed to be 100% unique with no duplicates?',
        answer:
          'Yes. Every batch is inserted into a JavaScript `Set` structure that verifies strict uniqueness before rendering or exporting.',
      },
      {
        question: 'Can I import the exported CSV into Shopify bulk discount apps or Klaviyo?',
        answer:
          'Yes. The CSV exports a clean `code` column formatted for direct upload into Klaviyo static coupon lists, WooCommerce, and Shopify bulk discount importers.',
      },
    ],
    relatedSlugs: [
      'sale-discount-strikethrough-calculator',
      'cart-abandonment-recovery-estimator',
      'sku-barcode-prefix-generator',
      'variant-csv-generator',
    ],
  },
  {
    number: 30,
    slug: 'monthly-store-pnl-builder',
    name: 'Monthly Store P&L (Profit & Loss) Summary Builder',
    shortDescription:
      'Build a structured e-commerce Profit & Loss statement (Net Sales, Gross Profit, Operating Expenses, EBITDA/Net Income) and export to CSV.',
    category: 'Profit & Pricing',
    categorySlug: 'profit-pricing',
    iconName: 'FileSpreadsheet',
    platforms: ['Shopify', 'Amazon Seller', 'Multi-Channel Brands', 'QuickBooks Prep'],
    tags: ['ecommerce pnl', 'profit and loss', 'income statement', 'net margin', 'ebitda'],
    quickAnswer:
      'Consolidate your monthly Gross Sales, Discounts, Refunds, Product COGS, Shipping/3PL expenses, Processing Fees, Ad Spend, Software SaaS, and Payroll/VA costs into an executive e-commerce Profit & Loss (P&L) statement with live percentage-of-revenue ratios and CSV export.',
    howToUse: [
      'Enter your Month/Period label, Gross Sales Revenue, Discounts Given, and Customer Refunds.',
      'Input your Cost of Sales (Landed Product COGS, Outbound Shipping/3PL, and Marketplace/Payment Fees).',
      'Enter your Operating Expenses (Paid Ads/Marketing, SaaS Apps/Software, Contractors/Payroll, and Other Overhead).',
      'Inspect the structured Income Statement waterfalls and click "Export P&L Statement (.CSV)".',
    ],
    formulaAndExample: {
      formula:
        'Net Sales = Gross Sales − Discounts − Refunds | Gross Profit = Net Sales − Total COGS/Fulfillment | Net Income = Gross Profit − Total OPEX',
      explanation:
        'Follows standard DTC & Marketplace e-commerce chart-of-accounts structure, expressing every line item both in dollars and as a percentage of Net Sales.',
      workedExample:
        'On $85,000 Gross Sales minus $5,000 discounts/refunds ($80,000 Net Sales), with $34,000 total COGS/shipping/fees ($46,000 Gross Profit, 57.5% gross margin) and $26,000 total OPEX (Ads + Apps + VAs), Net Profit is $20,000 (25.0% net margin).',
    },
    faqs: [
      {
        question: 'Should outbound shipping and payment processing fees sit in COGS or Operating Expenses?',
        answer:
          'In modern e-commerce accounting, variable order fulfillment costs (3PL pick/pack, postage, and payment processing fees) belong in Cost of Sales so Gross Profit reflects true variable contribution.',
      },
      {
        question: 'What is a healthy Net Profit Margin % for an established e-commerce store?',
        answer:
          'Healthy e-commerce brands typically target 55%–65% Gross Margin, 20%–30% Marketing/Ad Spend, 10%–15% Fixed OPEX, and 15%–25% bottom-line Net Profit Margin.',
      },
      {
        question: 'Why separate Discounts and Refunds from Gross Sales?',
        answer:
          'Tracking Discounts and Refunds above the Net Sales line reveals immediately if over-discounting or rising product returns are eroding top-line realization.',
      },
      {
        question: 'Is my store’s financial P&L data saved on any server?',
        answer:
          'Never. Every calculation and CSV export runs strictly inside your browser’s local memory.',
      },
    ],
    relatedSlugs: [
      'marketplace-profit-calculator',
      'break-even-roas-calculator',
      'return-refund-loss-calculator',
      'customer-ltv-repeat-calculator',
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_CATALOG.find((t) => t.slug === slug);
}

export function getToolsByCategorySlug(catSlug: CategorySlug): ToolDefinition[] {
  return TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug);
}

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

export const POPULAR_TOOL_SLUGS: string[] = [
  'thermal-label-cropper',
  'marketplace-profit-calculator',
  'variant-csv-generator',
  'fnsku-barcode-30-up-sheet',
  'break-even-roas-calculator',
  'bulk-image-renamer-exif-stripper',
  'shipping-box-dim-calculator',
  'marketplace-fee-comparison',
];

export const HOMEPAGE_PREVIEW_SLUGS: string[] = [
  'thermal-label-cropper',
  'marketplace-profit-calculator',
  'variant-csv-generator',
  'fnsku-barcode-30-up-sheet',
  'break-even-roas-calculator',
  'bulk-image-renamer-exif-stripper',
  'shipping-box-dim-calculator',
  'marketplace-fee-comparison',
  'safety-stock-reorder-point',
  'listing-title-bullet-checker',
  'seo-meta-pixel-char-checker',
  'monthly-store-pnl-builder',
];

