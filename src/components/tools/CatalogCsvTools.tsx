import React, { useState, useEffect } from 'react';
import {
  Download,
  Upload,
  RefreshCw,
  Copy,
  Check,
  Images,
  Sparkles,
} from 'lucide-react';
import {
  generateCartesianVariants,
  calculateSafetyStock,
  calculateEoq,
  computeUpcACheckDigit,
  computeEan13CheckDigit,
} from '../../utils/calculations';
import {
  downloadCSV,
  downloadTXT,
  createSampleProductImages,
  stripExifAndDownloadZip,
  ImageRenameItem,
} from '../../utils/exporters';

// ---------------------------------------------------------------------------
// 3. Shopify / WooCommerce Variant CSV Generator
// ---------------------------------------------------------------------------
export function VariantCsvGeneratorTool() {
  const [productTitle, setProductTitle] = useState('Merino Wool Travel Hoodie');
  const [skuPrefix, setSkuPrefix] = useState('MRN-HD');
  const [basePrice, setBasePrice] = useState(89.0);
  const [inventory, setInventory] = useState(40);
  const [weightGrams, setWeightGrams] = useState(380);
  const [opt1Name, setOpt1Name] = useState('Size');
  const [opt1Values, setOpt1Values] = useState('S, M, L, XL');
  const [opt2Name, setOpt2Name] = useState('Color');
  const [opt2Values, setOpt2Values] = useState('Obsidian Black, Alpine Navy, Heather Gray');
  const [opt3Name, setOpt3Name] = useState('');
  const [opt3Values, setOpt3Values] = useState('');

  const groups = [
    { name: opt1Name, values: opt1Values.split(',') },
    { name: opt2Name, values: opt2Values.split(',') },
    { name: opt3Name, values: opt3Values.split(',') },
  ].filter((g) => g.name.trim() && g.values.some((v) => v.trim()));

  const rows = generateCartesianVariants(
    productTitle,
    skuPrefix,
    basePrice,
    inventory,
    weightGrams,
    groups
  );

  const exportShopifyCsv = () => {
    const headers = [
      'Handle',
      'Title',
      'Option1 Name',
      'Option1 Value',
      'Option2 Name',
      'Option2 Value',
      'Option3 Name',
      'Option3 Value',
      'Variant SKU',
      'Variant Grams',
      'Variant Inventory Qty',
      'Variant Price',
    ];
    const csvRows = rows.map((r, i) => {
      const entries = Object.entries(r.options);
      return [
        r.handle,
        i === 0 ? r.title : '',
        entries[0]?.[0] || '',
        entries[0]?.[1] || '',
        entries[1]?.[0] || '',
        entries[1]?.[1] || '',
        entries[2]?.[0] || '',
        entries[2]?.[1] || '',
        r.sku,
        r.weightGrams,
        r.inventory,
        r.price.toFixed(2),
      ];
    });
    downloadCSV(`sellerkit-${rows[0]?.handle || 'variants'}-shopify.csv`, headers, csvRows);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Product Title</label>
          <input
            type="text"
            value={productTitle}
            onChange={(e) => setProductTitle(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">SKU Prefix</label>
            <input
              type="text"
              value={skuPrefix}
              onChange={(e) => setSkuPrefix(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Base Price ($)</label>
            <input
              type="number"
              step="0.5"
              value={basePrice}
              onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Default Stock Qty
            </label>
            <input
              type="number"
              value={inventory}
              onChange={(e) => setInventory(parseInt(e.target.value, 10) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Weight (Grams)</label>
            <input
              type="number"
              value={weightGrams}
              onChange={(e) => setWeightGrams(parseInt(e.target.value, 10) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="grid grid-cols-12 gap-2">
            <input
              type="text"
              placeholder="Option 1 (e.g. Size)"
              value={opt1Name}
              onChange={(e) => setOpt1Name(e.target.value)}
              className="col-span-4 px-2.5 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
            />
            <input
              type="text"
              placeholder="S, M, L, XL"
              value={opt1Values}
              onChange={(e) => setOpt1Values(e.target.value)}
              className="col-span-8 px-2.5 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div className="grid grid-cols-12 gap-2">
            <input
              type="text"
              placeholder="Option 2 (e.g. Color)"
              value={opt2Name}
              onChange={(e) => setOpt2Name(e.target.value)}
              className="col-span-4 px-2.5 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
            />
            <input
              type="text"
              placeholder="Black, Navy, Gray"
              value={opt2Values}
              onChange={(e) => setOpt2Values(e.target.value)}
              className="col-span-8 px-2.5 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div className="grid grid-cols-12 gap-2">
            <input
              type="text"
              placeholder="Option 3 (Optional)"
              value={opt3Name}
              onChange={(e) => setOpt3Name(e.target.value)}
              className="col-span-4 px-2.5 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
            />
            <input
              type="text"
              placeholder="Regular, Tall"
              value={opt3Values}
              onChange={(e) => setOpt3Values(e.target.value)}
              className="col-span-8 px-2.5 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={exportShopifyCsv}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Variant CSV ({rows.length} combinations)
        </button>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Cartesian Variant Matrix ({rows.length} SKUs)
          </h3>
          <span className="text-xs text-slate-500 font-mono">Handle: {rows[0]?.handle}</span>
        </div>
        <div className="overflow-x-auto max-h-80 overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 font-semibold text-slate-500">
                <th className="py-2 pr-2">#</th>
                <th className="py-2 px-2">Generated SKU</th>
                <th className="py-2 px-2">Options</th>
                <th className="py-2 px-2 text-right">Price</th>
                <th className="py-2 pl-2 text-right">Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, i) => (
                <tr key={r.sku + i} className="hover:bg-slate-50">
                  <td className="py-2 pr-2 text-slate-400">{i + 1}</td>
                  <td className="py-2 px-2 font-mono font-bold text-slate-900">{r.sku}</td>
                  <td className="py-2 px-2 text-slate-700">
                    {Object.entries(r.options)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(' · ')}
                  </td>
                  <td className="py-2 px-2 text-right font-semibold text-emerald-700">
                    ${r.price.toFixed(2)}
                  </td>
                  <td className="py-2 pl-2 text-right text-slate-600">{r.inventory}</td>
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
// 7. Bulk Product Image Renamer & EXIF Stripper (ZIP)
// ---------------------------------------------------------------------------
export function BulkImageRenamerExifStripperTool() {
  const [baseSlug, setBaseSlug] = useState('merino-travel-hoodie-navy');
  const [startNumber, setStartNumber] = useState(1);
  const [items, setItems] = useState<ImageRenameItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    createSampleProductImages().then((samples) => {
      setItems(samples);
    });
  }, []);

  const computedItems = items.map((item, idx) => {
    const numStr = String(startNumber + idx).padStart(2, '0');
    const cleanSlug =
      baseSlug
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .replace(/^-|-$/g, '') || 'product-photo';
    return {
      ...item,
      newName: `${cleanSlug}-${numStr}.jpg`,
    };
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const loaded: ImageRenameItem[] = [];
    for (const file of files) {
      const dataUrl = await new Promise<string>((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width || 800;
          canvas.height = img.height || 800;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', 0.92));
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve('');
        };
        img.src = url;
      });
      if (dataUrl) {
        loaded.push({
          originalName: file.name,
          newName: file.name,
          width: 800,
          height: 800,
          dataUrl,
        });
      }
    }
    if (loaded.length > 0) setItems(loaded);
  };

  const handleDownloadZip = async () => {
    setIsProcessing(true);
    try {
      await stripExifAndDownloadZip(
        computedItems,
        `${baseSlug || 'product-images'}-exif-clean.zip`
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-xl bg-slate-50/70 cursor-pointer transition-colors">
          <Upload className="w-6 h-6 text-slate-500 mb-1" />
          <span className="text-sm font-medium text-slate-800">
            Select Multiple Product Photos (JPG / PNG / WebP)
          </span>
          <span className="text-xs text-slate-500 mt-0.5">
            Re-encoded on local HTML5 Canvas to strip 100% of camera EXIF/GPS tags
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              SKU / SEO Base Filename Slug
            </label>
            <input
              type="text"
              value={baseSlug}
              onChange={(e) => setBaseSlug(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Start Index</label>
            <input
              type="number"
              min={1}
              value={startNumber}
              onChange={(e) => setStartNumber(parseInt(e.target.value, 10) || 1)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={isProcessing || computedItems.length === 0}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {isProcessing
            ? 'Building Clean ZIP Archive...'
            : `Strip EXIF & Download .ZIP (${computedItems.length} images)`}
        </button>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Batch Rename & EXIF Scrubbing Queue
          </h3>
          <span className="text-xs text-emerald-700 font-medium">
            EXIF / GPS Metadata Stripped via Canvas2D
          </span>
        </div>
        <div className="divide-y divide-slate-100 text-xs">
          {computedItems.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.dataUrl}
                  alt={item.newName}
                  className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <div className="text-slate-400 line-through truncate">{item.originalName}</div>
                  <div className="font-mono font-bold text-slate-900 truncate mt-0.5">
                    → {item.newName}
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 shrink-0">
                Clean JPEG · Ready
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 17. Safety Stock & Reorder Point Calculator
// ---------------------------------------------------------------------------
export function SafetyStockReorderPointTool() {
  const [avgDailySales, setAvgDailySales] = useState(15);
  const [maxDailySales, setMaxDailySales] = useState(25);
  const [avgLeadTimeDays, setAvgLeadTimeDays] = useState(14);
  const [maxLeadTimeDays, setMaxLeadTimeDays] = useState(20);
  const [currentInventory, setCurrentInventory] = useState(420);

  const res = calculateSafetyStock({
    avgDailySales,
    maxDailySales,
    avgLeadTimeDays,
    maxLeadTimeDays,
    currentInventory,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4 tabular-nums">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Avg Daily Sales (Units)
          </label>
          <input
            type="number"
            value={avgDailySales}
            onChange={(e) => setAvgDailySales(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Max Daily Sales (Units)
          </label>
          <input
            type="number"
            value={maxDailySales}
            onChange={(e) => setMaxDailySales(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Avg Supplier Lead Time (Days)
          </label>
          <input
            type="number"
            value={avgLeadTimeDays}
            onChange={(e) => setAvgLeadTimeDays(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Max Lead Time (Days)
          </label>
          <input
            type="number"
            value={maxLeadTimeDays}
            onChange={(e) => setMaxLeadTimeDays(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Current Available Warehouse / FBA Inventory (Units)
          </label>
          <input
            type="number"
            value={currentInventory}
            onChange={(e) => setCurrentInventory(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Reorder Point (ROP)</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {res.reorderPointUnits.toLocaleString()} units
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Trigger PO when stock hits {res.reorderPointUnits}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Safety Stock Buffer</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              {res.safetyStockUnits.toLocaleString()} units
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Days of Cover: {res.daysOfCover.toFixed(1)} days
            </div>
          </div>
        </div>

        <div
          className={`p-3.5 rounded-lg border text-xs font-semibold ${
            res.needsReorderNow
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {res.needsReorderNow
            ? `Action Required: Current stock (${currentInventory} units) is at or below your Reorder Point (${res.reorderPointUnits} units). Cut your next supplier PO now.`
            : `Healthy Inventory: You have ${currentInventory - res.reorderPointUnits} units of sell-through before reaching your Reorder Point.`}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 18. Economic Order Quantity (EOQ) Calculator
// ---------------------------------------------------------------------------
export function EoqCalculatorTool() {
  const [annualDemandUnits, setAnnualDemandUnits] = useState(6000);
  const [orderSetupCost, setOrderSetupCost] = useState(140);
  const [annualHoldingCostPerUnit, setAnnualHoldingCostPerUnit] = useState(3.2);

  const res = calculateEoq({
    annualDemandUnits,
    orderSetupCost,
    annualHoldingCostPerUnit,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Annual Demand (Units / Year)
          </label>
          <input
            type="number"
            value={annualDemandUnits}
            onChange={(e) => setAnnualDemandUnits(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Fixed Setup / Freight Booking Cost per PO ($)
          </label>
          <input
            type="number"
            value={orderSetupCost}
            onChange={(e) => setOrderSetupCost(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Annual Storage / Holding Cost per Unit ($ / Year)
          </label>
          <input
            type="number"
            step="0.25"
            value={annualHoldingCostPerUnit}
            onChange={(e) => setAnnualHoldingCostPerUnit(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Optimal EOQ Batch Size</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {res.eoqUnits.toLocaleString()} units
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {res.ordersPerYear.toFixed(1)} POs per year
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Reorder Cycle Interval</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              Every {Math.round(res.daysBetweenOrders)}d
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Total Cost: ${res.totalAnnualInventoryCost.toFixed(2)}/yr
            </div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Annual PO Ordering & Setup Cost</dt>
            <dd className="font-semibold text-slate-900">${res.annualOrderingCost.toFixed(2)}</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Annual Warehouse Holding Cost</dt>
            <dd className="font-semibold text-slate-900">${res.annualHoldingCost.toFixed(2)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 19. Product SKU & Barcode Prefix Generator
// ---------------------------------------------------------------------------
export function SkuBarcodePrefixTool() {
  const [catCode, setCatCode] = useState('APR');
  const [brandCode, setBrandCode] = useState('SKT');
  const [attrCode, setAttrCode] = useState('NVY');
  const [gs1Prefix, setGs1Prefix] = useState('036000');
  const [startSeq, setStartSeq] = useState(101);
  const [batchCount, setBatchCount] = useState(12);

  const generated = Array.from({ length: Math.min(100, Math.max(1, batchCount)) }, (_, idx) => {
    const seq = startSeq + idx;
    const sku = `${catCode}-${brandCode}-${attrCode}-${String(seq).padStart(4, '0')}`;
    const eleven = `${gs1Prefix.replace(/\D/g, '').padEnd(6, '0').slice(0, 6)}${String(seq).padStart(5, '0')}`;
    const upcA = computeUpcACheckDigit(eleven);
    const ean13 = computeEan13CheckDigit(`0${eleven}`);
    return { seq, sku, upcA, ean13 };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
            <input
              type="text"
              value={catCode}
              onChange={(e) => setCatCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Brand</label>
            <input
              type="text"
              value={brandCode}
              onChange={(e) => setBrandCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Variant</label>
            <input
              type="text"
              value={attrCode}
              onChange={(e) => setAttrCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">GS1 Prefix</label>
            <input
              type="text"
              value={gs1Prefix}
              onChange={(e) => setGs1Prefix(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Start #</label>
            <input
              type="number"
              value={startSeq}
              onChange={(e) => setStartSeq(parseInt(e.target.value, 10) || 1)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Count</label>
            <input
              type="number"
              min={1}
              max={100}
              value={batchCount}
              onChange={(e) => setBatchCount(parseInt(e.target.value, 10) || 10)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            downloadCSV(
              'sellerkit-skus-upcs.csv',
              ['Sequence', 'Standardized SKU', 'UPC-A (12-Digit)', 'EAN-13 (13-Digit)'],
              generated.map((g) => [g.seq, g.sku, g.upcA, g.ean13])
            )
          }
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export SKU & Barcode CSV ({generated.length} rows)
        </button>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900 mb-3">
          Standardized SKUs & Modulo-10 Check-Digit Barcodes
        </h3>
        <div className="overflow-x-auto max-h-72 overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 font-sans font-semibold text-slate-500">
                <th className="py-2 pr-2">SKU</th>
                <th className="py-2 px-2">UPC-A (12-Digit)</th>
                <th className="py-2 pl-2">EAN-13 (13-Digit)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {generated.map((g) => (
                <tr key={g.sku}>
                  <td className="py-2 pr-2 font-bold text-slate-900">{g.sku}</td>
                  <td className="py-2 px-2 text-emerald-700">{g.upcA}</td>
                  <td className="py-2 pl-2 text-slate-600">{g.ean13}</td>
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
// 29. Promo / Coupon Code Bulk Generator
// ---------------------------------------------------------------------------
export function PromoCouponBulkTool() {
  const [prefix, setPrefix] = useState('VIP');
  const [suffix, setSuffix] = useState('25');
  const [separator, setSeparator] = useState('-');
  const [codeLength, setCodeLength] = useState(6);
  const [quantity, setQuantity] = useState(50);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true);
  const [seed, setSeed] = useState(1);

  const codes = React.useMemo(() => {
    const alphabet = excludeAmbiguous
      ? '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
      : '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const set = new Set<string>();
    const target = Math.min(1000, Math.max(1, quantity));
    let attempts = 0;
    while (set.size < target && attempts < target * 10) {
      attempts++;
      let body = '';
      for (let i = 0; i < Math.max(4, Math.min(16, codeLength)); i++) {
        const randIdx = Math.floor(Math.random() * alphabet.length);
        body += alphabet[randIdx];
      }
      const parts = [prefix.trim(), body, suffix.trim()].filter(Boolean);
      set.add(parts.join(separator));
    }
    return Array.from(set);
  }, [prefix, suffix, separator, codeLength, quantity, excludeAmbiguous, seed]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Prefix</label>
            <input
              type="text"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Separator</label>
            <input
              type="text"
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Suffix</label>
            <input
              type="text"
              value={suffix}
              onChange={(e) => setSuffix(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Random Body Length
            </label>
            <input
              type="number"
              min={4}
              max={14}
              value={codeLength}
              onChange={(e) => setCodeLength(parseInt(e.target.value, 10) || 6)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Quantity (Up to 1,000)
            </label>
            <input
              type="number"
              min={1}
              max={1000}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 50)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={excludeAmbiguous}
            onChange={(e) => setExcludeAmbiguous(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600"
          />
          Exclude lookalike characters (`0`, `O`, `1`, `I`)
        </label>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={() =>
              downloadCSV(
                'sellerkit-promo-codes.csv',
                ['Promo Code'],
                codes.map((c) => [c])
              )
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV ({codes.length})
          </button>
          <button
            type="button"
            onClick={() => downloadTXT('sellerkit-promo-codes.txt', codes.join('\n'))}
            className="px-3.5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
          >
            TXT
          </button>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Deduplicated Promo Codes ({codes.length} unique)
          </h3>
          <span className="text-xs text-emerald-700 font-medium">Set-Verified Zero Collisions</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-72 overflow-y-auto p-3 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs">
          {codes.slice(0, 90).map((c) => (
            <div
              key={c}
              className="px-2.5 py-1.5 bg-white border border-slate-200 rounded text-slate-800 truncate"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
