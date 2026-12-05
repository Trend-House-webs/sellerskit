import React, { useState } from 'react';
import {
  Download,
  Upload,
  Crop,
  Copy,
  Check,
  Printer,
  Plus,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import {
  calculateDimWeight,
  calculatePalletFit,
} from '../../utils/calculations';
import {
  exportCropped4x6LabelPdf,
  exportFnsku30UpPdf,
  exportAvery5160AddressPdf,
  exportInvoicePackingSlipPdf,
  generateBarcodeDataUrl,
  downloadCSV,
  downloadTXT,
} from '../../utils/exporters';

// ---------------------------------------------------------------------------
// 1. 4x6 Thermal Shipping Label Cropper
// ---------------------------------------------------------------------------
export function ThermalLabelCropperTool() {
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [fileName, setFileName] = useState<string>('Demo-USPS-Priority-8.5x11-Sheet.pdf (Built-in)');
  const [preset, setPreset] = useState<'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'custom'>('top-left');
  const [region, setRegion] = useState({ xPct: 4, yPct: 3, widthPct: 47, heightPct: 55 });
  const [isExporting, setIsExporting] = useState(false);

  const selectPreset = (p: typeof preset) => {
    setPreset(p);
    if (p === 'top-left') setRegion({ xPct: 4, yPct: 3, widthPct: 47, heightPct: 55 });
    if (p === 'top-right') setRegion({ xPct: 50, yPct: 3, widthPct: 47, heightPct: 55 });
    if (p === 'bottom-left') setRegion({ xPct: 4, yPct: 43, widthPct: 47, heightPct: 55 });
    if (p === 'bottom-right') setRegion({ xPct: 50, yPct: 43, widthPct: 47, heightPct: 55 });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    setPdfBytes(new Uint8Array(buf));
    setFileName(file.name);
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      await exportCropped4x6LabelPdf(pdfBytes, region);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            1. Select 8.5x11" Shipping Label PDF (or use built-in demo sheet)
          </label>
          <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-xl bg-slate-50/70 cursor-pointer transition-colors">
            <Upload className="w-6 h-6 text-slate-500 mb-1.5" />
            <span className="text-sm font-medium text-slate-800">{fileName}</span>
            <span className="text-xs text-slate-500 mt-0.5">
              Click to load a local PDF — processed 100% in browser memory
            </span>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2">
            2. Quadrant Crop Region Preset
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: 'top-left', label: 'Top-Left' },
                { id: 'top-right', label: 'Top-Right' },
                { id: 'bottom-left', label: 'Bottom-Left' },
                { id: 'bottom-right', label: 'Bottom-Right' },
              ] as const
            ).map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => selectPreset(q.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  preset === q.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">X Offset (%)</label>
            <input
              type="number"
              value={region.xPct}
              onChange={(e) => {
                setPreset('custom');
                setRegion({ ...region, xPct: parseFloat(e.target.value) || 0 });
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Y Offset (%)</label>
            <input
              type="number"
              value={region.yPct}
              onChange={(e) => {
                setPreset('custom');
                setRegion({ ...region, yPct: parseFloat(e.target.value) || 0 });
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Width (%)</label>
            <input
              type="number"
              value={region.widthPct}
              onChange={(e) => {
                setPreset('custom');
                setRegion({ ...region, widthPct: parseFloat(e.target.value) || 10 });
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Height (%)</label>
            <input
              type="number"
              value={region.heightPct}
              onChange={(e) => {
                setPreset('custom');
                setRegion({ ...region, heightPct: parseFloat(e.target.value) || 10 });
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isExporting}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <Crop className="w-4 h-4" />
          {isExporting ? 'Generating 4x6 Thermal PDF...' : 'Download Cropped 4x6" Thermal PDF'}
        </button>
      </div>

      {/* Live Visual Cutting Mat Canvas */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-900">
            8.5" × 11" Source Sheet → 4" × 6" Thermal Output
          </span>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            288 × 432 pt @ 72 DPI
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] aspect-[8.5/11] bg-slate-100 border border-slate-300 rounded-lg p-3 overflow-hidden">
          {/* Simulated 8.5x11 sheet content */}
          <div className="w-full h-full bg-white border border-slate-200 relative p-3 text-[10px] font-mono text-slate-700 select-none">
            <div className="w-[46%] h-[54%] border border-slate-800 p-2 flex flex-col justify-between">
              <div>
                <div className="font-bold text-slate-900 text-xs border-b border-slate-800 pb-1">
                  P · PRIORITY MAIL 2-DAY
                </div>
                <div className="mt-1 text-[8px] text-slate-500">
                  SELLERKIT FULFILLMENT · AUSTIN TX 78701
                </div>
                <div className="mt-2 font-bold text-slate-900 text-[9px]">
                  SHIP TO: ALEXANDER MERCER
                  <br />
                  1480 MARKET ST APT 402
                  <br />
                  SAN FRANCISCO CA 94102
                </div>
              </div>
              <div className="border-t border-slate-300 pt-1">
                <div className="h-6 w-full bg-[repeating-linear-gradient(90deg,#0f172a,#0f172a_2px,transparent_2px,transparent_4px)]" />
                <div className="text-[7px] text-center mt-0.5 font-bold">
                  9405 5118 9956 2841 7721 09
                </div>
              </div>
            </div>

            {/* Active Green Crop Boundary Overlay */}
            <div
              className="absolute border-2 border-emerald-500 bg-emerald-500/10 transition-all duration-150 flex items-end justify-end p-1"
              style={{
                left: `${region.xPct}%`,
                top: `${region.yPct}%`,
                width: `${region.widthPct}%`,
                height: `${region.heightPct}%`,
              }}
            >
              <span className="bg-emerald-600 text-white text-[9px] font-sans font-bold px-1.5 py-0.5 rounded">
                4×6" CROP
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Amazon FNSKU / Barcode 30-Up Label Sheet Generator
// ---------------------------------------------------------------------------
export function FnskuBarcode30UpTool() {
  const [fnsku, setFnsku] = useState('X002K8LM9P');
  const [title, setTitle] = useState('Insulated Stainless Travel Mug 20oz - Matte Black');
  const [condition, setCondition] = useState('New');
  const [count, setCount] = useState(30);

  const barcodePreview = generateBarcodeDataUrl(fnsku);
  const items = Array.from({ length: Math.min(30, Math.max(1, count)) }, () => ({
    fnsku,
    title,
    condition,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Amazon FNSKU or SKU Code
          </label>
          <input
            type="text"
            value={fnsku}
            onChange={(e) => setFnsku(e.target.value.toUpperCase())}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Product Label Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            >
              <option value="New">New</option>
              <option value="Renewed">Renewed</option>
              <option value="Used - Like New">Used - Like New</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Labels on Sheet (1–30)
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={count}
              onChange={(e) => setCount(Math.min(30, Math.max(1, parseInt(e.target.value, 10) || 1)))}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportFnsku30UpPdf(items)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download 30-Up FNSKU PDF Sheet
        </button>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Single Label Vector Preview & 3×10 Sheet Matrix ({items.length}/30 cells)
          </h3>
          <span className="text-xs text-slate-500">Avery 5160 (1" × 2-5/8")</span>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center">
          {barcodePreview && (
            <img
              src={barcodePreview}
              alt={`Code-128 barcode for ${fnsku}`}
              className="h-14 object-contain"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="text-xs text-slate-700 mt-1 truncate max-w-xs">{title}</div>
          <div className="text-[11px] font-bold text-slate-900">{condition}</div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 max-h-56 overflow-y-auto p-2 bg-slate-100 rounded-lg">
          {Array.from({ length: 30 }).map((_, idx) => {
            const active = idx < items.length;
            return (
              <div
                key={idx}
                className={`p-2 rounded border text-[10px] truncate ${
                  active
                    ? 'bg-white border-slate-300 text-slate-900'
                    : 'bg-slate-50 border-dashed border-slate-200 text-slate-400'
                }`}
              >
                <div className="font-mono font-bold">{active ? fnsku : 'Empty Cell'}</div>
                <div className="truncate text-[9px] text-slate-500">
                  {active ? title : `#${idx + 1}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 10. Invoice / Packing Slip HTML-to-PDF Generator
// ---------------------------------------------------------------------------
export function InvoicePackingSlipTool() {
  const [sellerName, setSellerName] = useState('SellersKit Direct Studio');
  const [sellerAddress, setSellerAddress] = useState('742 Commerce Blvd Ste 200, Austin, TX 78701');
  const [buyerName, setBuyerName] = useState('Jordan Vance');
  const [buyerAddress, setBuyerAddress] = useState('1480 Market Street Apt 402, San Francisco, CA 94102');
  const [orderNumber, setOrderNumber] = useState('SK-10492');
  const [orderDate, setOrderDate] = useState('2026-12-04');
  const [taxRatePct, setTaxRatePct] = useState(8.25);
  const [discountDollars, setDiscountDollars] = useState(5.0);
  const [notes, setNotes] = useState('Thank you for your order! Questions? Email support@sellerskit.online');
  const [items, setItems] = useState([
    { title: 'Merino Wool Travel Crewneck - Navy / L', sku: 'MRN-CRW-NVY-L', qty: 2, unitPrice: 48.0 },
    { title: 'Cedar Garment Care Brush', sku: 'CDR-BRS-01', qty: 1, unitPrice: 16.5 },
  ]);

  const subtotal = items.reduce((acc, i) => acc + i.qty * i.unitPrice, 0);
  const taxable = Math.max(0, subtotal - discountDollars);
  const taxDollars = taxable * (taxRatePct / 100);
  const grandTotal = taxable + taxDollars;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Seller Brand</label>
            <input
              type="text"
              value={sellerName}
              onChange={(e) => setSellerName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Seller Address</label>
            <input
              type="text"
              value={sellerAddress}
              onChange={(e) => setSellerAddress(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Buyer Name</label>
            <input
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Buyer Ship-To</label>
            <input
              type="text"
              value={buyerAddress}
              onChange={(e) => setBuyerAddress(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Order #</label>
            <input
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Tax Rate (%)</label>
            <input
              type="number"
              step="0.25"
              value={taxRatePct}
              onChange={(e) => setTaxRatePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Line Items</span>
            <button
              type="button"
              onClick={() =>
                setItems([...items, { title: 'New Item', sku: 'SKU-NEW', qty: 1, unitPrice: 25 }])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Line
            </button>
          </div>
          {items.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                aria-label="Item title"
                value={item.title}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...item, title: e.target.value };
                  setItems(next);
                }}
                className="col-span-5 px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
              <input
                type="text"
                aria-label="Item SKU"
                value={item.sku}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...item, sku: e.target.value };
                  setItems(next);
                }}
                className="col-span-3 px-2 py-1.5 border border-slate-300 rounded text-xs font-mono"
              />
              <input
                type="number"
                aria-label="Quantity"
                value={item.qty}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...item, qty: parseInt(e.target.value, 10) || 1 };
                  setItems(next);
                }}
                className="col-span-2 px-2 py-1.5 border border-slate-300 rounded text-xs tabular-nums"
              />
              <input
                type="number"
                aria-label="Unit price"
                step="0.5"
                value={item.unitPrice}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...item, unitPrice: parseFloat(e.target.value) || 0 };
                  setItems(next);
                }}
                className="col-span-2 px-2 py-1.5 border border-slate-300 rounded text-xs tabular-nums"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            exportInvoicePackingSlipPdf({
              sellerName,
              sellerAddress,
              buyerName,
              buyerAddress,
              orderNumber,
              orderDate,
              taxRatePct,
              discountDollars,
              notes,
              items,
            })
          }
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Invoice / Packing Slip PDF
        </button>
      </div>

      {/* Live Invoice Preview */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="flex justify-between items-start border-b border-slate-200 pb-4">
          <div>
            <div className="text-base font-bold text-slate-900">{sellerName}</div>
            <div className="text-xs text-slate-500">{sellerAddress}</div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-900">INVOICE / PACKING SLIP</div>
            <div className="text-xs text-slate-500 font-mono">#{orderNumber}</div>
          </div>
        </div>
        <div className="text-xs">
          <div className="font-semibold text-slate-500">SHIP TO:</div>
          <div className="font-bold text-slate-900 mt-0.5">{buyerName}</div>
          <div className="text-slate-600">{buyerAddress}</div>
        </div>
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-1.5 text-left">Item</th>
              <th className="py-1.5 text-left">SKU</th>
              <th className="py-1.5 text-right">Qty</th>
              <th className="py-1.5 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item, idx) => (
              <tr key={idx}>
                <td className="py-2 font-medium text-slate-900">{item.title}</td>
                <td className="py-2 font-mono text-slate-500">{item.sku}</td>
                <td className="py-2 text-right">{item.qty}</td>
                <td className="py-2 text-right font-semibold">
                  ${(item.qty * item.unitPrice).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-slate-200 pt-3 text-right text-xs space-y-1">
          <div>Subtotal: ${subtotal.toFixed(2)}</div>
          <div>Discount: -${discountDollars.toFixed(2)}</div>
          <div>Tax ({taxRatePct}%): ${taxDollars.toFixed(2)}</div>
          <div className="text-sm font-bold text-emerald-700">
            Grand Total: ${grandTotal.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 11. Avery 5160 / Address Label Sheet Generator
// ---------------------------------------------------------------------------
export function Avery5160AddressLabelTool() {
  const defaultLines = [
    'Alexander Mercer | 1480 Market Street Apt 402 | San Francisco, CA 94102 | USA',
    'Elena Rostova | 2901 Pearl Street Ste 110 | Boulder, CO 80301 | USA',
    'Marcus Vance | 88 Queensway West #1204 | Toronto, ON M5J 2Y3 | CANADA',
    'Sophia Chen | 410 Terry Ave North | Seattle, WA 98109 | USA',
    'Liam OConnor | 742 Evergreen Terrace | Austin, TX 78701 | USA',
    'Hannah Abbott | 195 Broadway Floor 14 | New York, NY 10007 | USA',
  ].join('\n');

  const [rawText, setRawText] = useState(defaultLines);

  const parsedAddresses = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('|').map((s) => s.trim());
      return {
        name: parts[0] || 'Recipient Name',
        street: parts[1] || '123 Main Street',
        cityStateZip: parts[2] || 'Austin, TX 78701',
        country: parts[3] || 'USA',
      };
    });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <label htmlFor="avery-input" className="text-sm font-semibold text-slate-900">
            Customer Addresses (1 per line, pipe `|` separated)
          </label>
          <button
            type="button"
            onClick={() =>
              setRawText(Array.from({ length: 5 }, () => defaultLines).join('\n'))
            }
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            Fill 30 Sample Labels
          </button>
        </div>
        <textarea
          id="avery-input"
          rows={8}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          className="w-full p-3 border border-slate-300 rounded-lg text-xs font-mono"
        />
        <button
          type="button"
          onClick={() => exportAvery5160AddressPdf(parsedAddresses)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Avery 5160 PDF Sheet ({Math.min(30, parsedAddresses.length)} labels)
        </button>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Avery 5160 3×10 Sheet Layout Preview
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            {Math.min(30, parsedAddresses.length)} / 30 cells populated
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto p-2 bg-slate-100 rounded-lg">
          {Array.from({ length: 30 }).map((_, idx) => {
            const addr = parsedAddresses[idx];
            return (
              <div
                key={idx}
                className={`p-2 rounded border text-[10px] leading-tight ${
                  addr
                    ? 'bg-white border-slate-300 text-slate-800'
                    : 'bg-slate-50 border-dashed border-slate-200 text-slate-400'
                }`}
              >
                {addr ? (
                  <>
                    <div className="font-bold text-slate-900 truncate">{addr.name}</div>
                    <div className="truncate">{addr.street}</div>
                    <div className="truncate">{addr.cityStateZip}</div>
                    <div className="font-semibold text-[9px] text-slate-500">{addr.country}</div>
                  </>
                ) : (
                  <div>Empty Slot #{idx + 1}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 22. Shipping Box Dimensional Weight (DIM) Calculator
// ---------------------------------------------------------------------------
export function ShippingBoxDimTool() {
  const [length, setLength] = useState(18);
  const [width, setWidth] = useState(14);
  const [height, setHeight] = useState(12);
  const [actualWeight, setActualWeight] = useState(10);
  const [divisor, setDivisor] = useState(139);

  const res = calculateDimWeight({ length, width, height, actualWeight, divisor });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2">
            Carrier Volumetric Divisor Preset
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 139, label: '139 (UPS / FedEx)' },
              { val: 166, label: '166 (USPS Domestic)' },
              { val: 5000, label: '5000 (Metric cm/kg)' },
            ].map((d) => (
              <button
                key={d.val}
                type="button"
                onClick={() => setDivisor(d.val)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  divisor === d.val
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Length</label>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Width</label>
            <input
              type="number"
              value={width}
              onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Height</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Scale Wt</label>
            <input
              type="number"
              value={actualWeight}
              onChange={(e) => setActualWeight(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Final Billable Weight</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              {res.billableWeight.toFixed(1)} {divisor === 5000 ? 'kg' : 'lbs'}
            </div>
            <div
              className={`text-xs font-semibold mt-1 ${
                res.isDimBilled ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              {res.isDimBilled
                ? `Billed by DIM (+${res.weightDifference.toFixed(1)} over scale)`
                : 'Billed by Actual Scale Weight'}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Calculated DIM Weight</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {res.dimWeight.toFixed(1)} {divisor === 5000 ? 'kg' : 'lbs'}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Cubic Size: {res.cubicSize.toLocaleString()} {divisor === 5000 ? 'cm³' : 'in³'}
            </div>
          </div>
        </div>

        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">UPS / FedEx Daily (Divisor 139)</dt>
            <dd className="font-semibold text-slate-900">
              {Math.ceil((res.cubicSize / 139) * 10) / 10} lbs
            </dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">USPS Priority / Ground (Divisor 166)</dt>
            <dd className="font-semibold text-slate-900">
              {res.cubicSize > 1728
                ? `${Math.ceil((res.cubicSize / 166) * 10) / 10} lbs`
                : `${actualWeight} lbs (Exempt ≤ 1,728 in³)`}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 23. Pallet / Carton Fit & Stack Estimator
// ---------------------------------------------------------------------------
export function PalletCartonFitTool() {
  const [cartonLength, setCartonLength] = useState(16);
  const [cartonWidth, setCartonWidth] = useState(12);
  const [cartonHeight, setCartonHeight] = useState(12);
  const [cartonWeight, setCartonWeight] = useState(24);
  const [palletLength, setPalletLength] = useState(48);
  const [palletWidth, setPalletWidth] = useState(40);
  const [maxStackHeight, setMaxStackHeight] = useState(66);
  const [maxPalletWeight, setMaxPalletWeight] = useState(1500);

  const res = calculatePalletFit({
    cartonLength,
    cartonWidth,
    cartonHeight,
    cartonWeight,
    palletLength,
    palletWidth,
    maxStackHeight,
    maxPalletWeight,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4 tabular-nums">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Master Carton L (in)
          </label>
          <input
            type="number"
            value={cartonLength}
            onChange={(e) => setCartonLength(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Master Carton W (in)
          </label>
          <input
            type="number"
            value={cartonWidth}
            onChange={(e) => setCartonWidth(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Master Carton H (in)
          </label>
          <input
            type="number"
            value={cartonHeight}
            onChange={(e) => setCartonHeight(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Carton Weight (lbs)
          </label>
          <input
            type="number"
            value={cartonWeight}
            onChange={(e) => setCartonWeight(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Pallet Length (in)</label>
          <input
            type="number"
            value={palletLength}
            onChange={(e) => setPalletLength(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Pallet Width (in)</label>
          <input
            type="number"
            value={palletWidth}
            onChange={(e) => setPalletWidth(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Max Cargo Height (in)
          </label>
          <input
            type="number"
            value={maxStackHeight}
            onChange={(e) => setMaxStackHeight(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Max Pallet Wt (lbs)
          </label>
          <input
            type="number"
            value={maxPalletWeight}
            onChange={(e) => setMaxPalletWeight(parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4 tabular-nums">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Total Stackable Cartons</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {res.totalStackableCartons} boxes
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Ti × Hi: {res.cartonsPerLayer} / layer × {res.maxLayersByHeight} layers
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Total Cargo Weight</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              {res.totalCargoWeight.toLocaleString()} lbs
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Cube Utilization: {res.volumeUtilizationPct.toFixed(1)}%
            </div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Cartons per Horizontal Layer (Ti)</dt>
            <dd className="font-semibold text-slate-900">{res.cartonsPerLayer} cartons</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Max Vertical Layers (Hi)</dt>
            <dd className="font-semibold text-slate-900">{res.maxLayersByHeight} layers</dd>
          </div>
          <div className="py-2 flex justify-between">
            <dt className="text-slate-600">Primary Limiting Constraint</dt>
            <dd className="font-semibold text-slate-900">{res.limitingFactor}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 26. Order Tracking Link Generator (Bulk)
// ---------------------------------------------------------------------------
export function OrderTrackingLinkTool() {
  const [carrier, setCarrier] = useState<'USPS' | 'UPS' | 'FedEx' | 'DHL' | 'RoyalMail' | 'Custom'>('USPS');
  const [customTemplate, setCustomTemplate] = useState('https://track.aftership.com/{tracking}');
  const [rawNumbers, setRawNumbers] = useState(
    ['9405511899562841772109', '9400111899223847192011', '9274899998241155220081'].join('\n')
  );

  const buildUrl = (num: string) => {
    const clean = num.replace(/\s+/g, '');
    if (carrier === 'USPS')
      return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(clean)}`;
    if (carrier === 'UPS')
      return `https://www.ups.com/track?tracknum=${encodeURIComponent(clean)}`;
    if (carrier === 'FedEx')
      return `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(clean)}`;
    if (carrier === 'DHL')
      return `https://www.dhl.com/us-en/home/tracking.html?tracking-id=${encodeURIComponent(clean)}`;
    if (carrier === 'RoyalMail')
      return `https://www.royalmail.com/track-your-item#/tracking-results/${encodeURIComponent(clean)}`;
    return customTemplate.replace('{tracking}', encodeURIComponent(clean));
  };

  const rows = rawNumbers
    .split('\n')
    .map((n) => n.trim())
    .filter(Boolean)
    .map((num) => ({ tracking: num, url: buildUrl(num) }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2">Select Carrier</label>
          <div className="grid grid-cols-3 gap-2">
            {(['USPS', 'UPS', 'FedEx', 'DHL', 'RoyalMail', 'Custom'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCarrier(c)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  carrier === c
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {carrier === 'Custom' && (
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Custom URL Template (use {'{tracking}'})
            </label>
            <input
              type="text"
              value={customTemplate}
              onChange={(e) => setCustomTemplate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono"
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Tracking Numbers (One per line)
          </label>
          <textarea
            rows={6}
            value={rawNumbers}
            onChange={(e) => setRawNumbers(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg text-xs font-mono"
          />
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Generated Carrier Deep-Links ({rows.length})
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                downloadCSV(
                  'sellerkit-tracking-links.csv',
                  ['Carrier', 'Tracking Number', 'Direct Tracking URL'],
                  rows.map((r) => [carrier, r.tracking, r.url])
                )
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              type="button"
              onClick={() =>
                downloadTXT(
                  'sellerkit-tracking-links.txt',
                  rows.map((r) => `${r.tracking}\t${r.url}`).join('\n')
                )
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
            >
              TXT
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 text-xs font-mono max-h-72 overflow-y-auto">
          {rows.map((r, idx) => (
            <div key={idx} className="py-2.5 flex items-center justify-between gap-4">
              <span className="font-bold text-slate-900 shrink-0">{r.tracking}</span>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline truncate inline-flex items-center gap-1"
              >
                <span className="truncate">{r.url}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
