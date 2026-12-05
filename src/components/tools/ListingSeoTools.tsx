import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  Download,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { scanListingForBannedWords } from '../../utils/calculations';
import { downloadTXT } from '../../utils/exporters';

// ---------------------------------------------------------------------------
// 6. Marketplace Listing Title & Bullet Character Limit Checker
// ---------------------------------------------------------------------------
export function ListingTitleBulletCheckerTool() {
  const [preset, setPreset] = useState<'Amazon' | 'Etsy' | 'eBay' | 'TikTok Shop'>('Amazon');
  const [title, setTitle] = useState(
    'SellerKit Insulated Stainless Steel Travel Mug 20oz - Leakproof Vacuum Tumbler with Flip Lid for Hot & Cold Coffee'
  );
  const [bullets, setBullets] = useState([
    'DOUBLE-WALL VACUUM INSULATION: Keeps morning coffee piping hot for up to 8 hours and iced drinks frosty cold for 24 hours without exterior condensation.',
    '100% LEAKPROOF FLIP LID: Precision silicone gasket locks tightly inside backpacks, gym bags, and standard car cup holders.',
    '18/8 FOOD-GRADE STAINLESS STEEL: Rust-resistant, BPA-free electro-polished interior never retains metallic odors or lingering flavors.',
  ]);
  const [keywords, setKeywords] = useState(
    'travel coffee mug insulated tumbler stainless steel cup holder friendly commuter thermos'
  );

  const limits = {
    Amazon: { titleMax: 200, bulletMax: 250, kwMax: 249 },
    Etsy: { titleMax: 140, bulletMax: 300, kwMax: 260 },
    eBay: { titleMax: 80, bulletMax: 250, kwMax: 200 },
    'TikTok Shop': { titleMax: 120, bulletMax: 250, kwMax: 250 },
  }[preset];

  const getByteLength = (str: string) => new TextEncoder().encode(str).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">Marketplace Limit Preset</span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['Amazon', 'Etsy', 'eBay', 'TikTok Shop'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPreset(p)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  preset === p ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
            <label htmlFor="lt-title" className="text-slate-700 font-semibold">
              Product Title
            </label>
            <span
              className={
                title.length > limits.titleMax ? 'text-rose-600 font-bold' : 'text-slate-500'
              }
            >
              {title.length} / {limits.titleMax} chars ({limits.titleMax - title.length} remaining)
            </span>
          </div>
          <textarea
            id="lt-title"
            rows={2}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        <div className="space-y-3">
          {bullets.map((b, idx) => (
            <div key={idx}>
              <div className="flex justify-between text-xs mb-1 tabular-nums">
                <label className="font-medium text-slate-700">Bullet Point #{idx + 1}</label>
                <span
                  className={
                    b.length > limits.bulletMax ? 'text-rose-600 font-bold' : 'text-slate-500'
                  }
                >
                  {b.length} / {limits.bulletMax} chars
                </span>
              </div>
              <textarea
                rows={2}
                value={b}
                onChange={(e) => {
                  const next = [...bullets];
                  next[idx] = e.target.value;
                  setBullets(next);
                }}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs"
              />
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1 tabular-nums">
            <label className="font-medium text-slate-700">
              Backend Search Terms / Tags (UTF-8 Bytes)
            </label>
            <span
              className={
                getByteLength(keywords) > limits.kwMax
                  ? 'text-rose-600 font-bold'
                  : 'text-slate-500'
              }
            >
              {getByteLength(keywords)} / {limits.kwMax} bytes
            </span>
          </div>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono"
          />
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 tabular-nums">
        <h3 className="text-base font-semibold text-slate-900">
          {preset} Compliance & Character Telemetry
        </h3>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Title Length Status</dt>
            <dd
              className={`font-semibold ${
                title.length <= limits.titleMax ? 'text-emerald-700' : 'text-rose-600'
              }`}
            >
              {title.length <= limits.titleMax
                ? `Pass (${title.length}/${limits.titleMax})`
                : `Over by ${title.length - limits.titleMax} chars`}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Mobile SERP Cut-Off (First 80 Chars)</dt>
            <dd className="font-medium text-slate-900">{Math.min(80, title.length)} / 80 chars</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-slate-600">Backend Keywords Byte Count</dt>
            <dd
              className={`font-semibold ${
                getByteLength(keywords) <= limits.kwMax ? 'text-emerald-700' : 'text-rose-600'
              }`}
            >
              {getByteLength(keywords)} / {limits.kwMax} B
            </dd>
          </div>
        </dl>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
          <div className="font-semibold text-slate-700 mb-1">
            Mobile 80-Character Fold Preview:
          </div>
          <div className="text-slate-900 font-medium">
            {title.slice(0, 80)}
            {title.length > 80 ? '...' : ''}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 20. SEO Meta Title & Description Pixel/Char Checker for Products
// ---------------------------------------------------------------------------
export function SeoMetaPixelCharCheckerTool() {
  const [metaTitle, setMetaTitle] = useState(
    'Merino Wool Travel Hoodie – Lightweight Odor-Resistant Layer | SellerKit'
  );
  const [slug, setSlug] = useState('merino-wool-travel-hoodie');
  const [metaDesc, setMetaDesc] = useState(
    'Shop the temperature-regulating 100% Australian Merino Wool Travel Hoodie. Naturally odor-resistant, packable, and backed by free 30-day exchanges.'
  );
  const [price, setPrice] = useState('89.00');
  const [brandName, setBrandName] = useState('SellerKit Goods');

  const measurePixels = (text: string, font: string) => {
    if (typeof document === 'undefined') return text.length * 9;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return text.length * 9;
    ctx.font = font;
    return Math.round(ctx.measureText(text).width);
  };

  const titlePx = useMemo(() => measurePixels(metaTitle, '20px Arial, sans-serif'), [metaTitle]);
  const descPx = useMemo(() => measurePixels(metaDesc, '14px Arial, sans-serif'), [metaDesc]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
            <label htmlFor="seo-title-input" className="text-slate-700 font-semibold">
              SEO Meta Title
            </label>
            <span className={titlePx > 580 ? 'text-rose-600 font-bold' : 'text-emerald-700'}>
              {titlePx} / 580 px · {metaTitle.length} / 60 chars
            </span>
          </div>
          <input
            id="seo-title-input"
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
            <label htmlFor="seo-desc-input" className="text-slate-700 font-semibold">
              SEO Meta Description
            </label>
            <span className={descPx > 920 ? 'text-rose-600 font-bold' : 'text-emerald-700'}>
              {descPx} / 920 px · {metaDesc.length} / 155 chars
            </span>
          </div>
          <textarea
            id="seo-desc-input"
            rows={3}
            value={metaDesc}
            onChange={(e) => setMetaDesc(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="seo-slug-input" className="block text-xs font-medium text-slate-600 mb-1">
              URL Slug
            </label>
            <input
              id="seo-slug-input"
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono"
            />
          </div>
          <div>
            <label htmlFor="seo-price-input" className="block text-xs font-medium text-slate-600 mb-1">
              Product Price ($)
            </label>
            <input
              id="seo-price-input"
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="seo-brand-input" className="block text-xs font-medium text-slate-600 mb-1">
              Brand Entity
            </label>
            <input
              id="seo-brand-input"
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="text-xs font-semibold text-slate-500">
          Live Google Product Search Result Preview (580px Title / 920px Description)
        </div>
        <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-1.5">
          <div className="text-xs text-slate-600 truncate">
            https://store.example.com › products › {slug}
          </div>
          <div className="text-lg font-medium text-[#1a0dab] hover:underline leading-snug">
            {metaTitle}
          </div>
          <div className="text-xs text-slate-700 leading-relaxed">{metaDesc}</div>
          <div className="text-xs text-slate-600 pt-1 flex items-center gap-2 tabular-nums">
            <span className="font-semibold text-slate-900">${price}</span>
            <span>·</span>
            <span className="text-emerald-700 font-medium">In stock</span>
            <span>·</span>
            <span>Brand: {brandName}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 21. Banned / Trigger Words Checker for Product Listings
// ---------------------------------------------------------------------------
export function BannedWordsCheckerTool() {
  const [copyText, setCopyText] = useState(
    'Our miracle antibacterial bamboo cutting board provides a 100% guaranteed sanitary surface that heals kitchen prep headaches. Best seller item with free shipping—visit www.mybrandstore.com to buy now!'
  );

  const matches = useMemo(() => scanListingForBannedWords(copyText), [copyText]);

  const handleAutoSanitize = () => {
    let cleaned = copyText;
    for (const m of matches) {
      const regex = new RegExp(m.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      cleaned = cleaned.replace(regex, m.suggestion.split(' / ')[0]);
    }
    setCopyText(cleaned);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <label htmlFor="bw-input" className="text-sm font-semibold text-slate-900">
            Paste Product Title, Bullets & Description
          </label>
          <button
            type="button"
            onClick={handleAutoSanitize}
            disabled={matches.length === 0}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 disabled:text-slate-400 cursor-pointer"
          >
            Auto-Replace Flagged Terms
          </button>
        </div>
        <textarea
          id="bw-input"
          rows={7}
          value={copyText}
          onChange={(e) => setCopyText(e.target.value)}
          className="w-full p-3.5 border border-slate-300 rounded-lg text-sm leading-relaxed"
        />
      </div>

      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900">
            Policy Trigger Scan Results ({matches.length} flags)
          </h3>
          {matches.length === 0 ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> Zero Trigger Words Detected
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
              <AlertTriangle className="w-4 h-4" /> Suppression Risk Detected
            </span>
          )}
        </div>

        {matches.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-600">
            Your listing text passed all FIFRA pesticide, medical claim, superlative badge, and
            external URL checks.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 text-xs max-h-72 overflow-y-auto">
            {matches.map((m) => (
              <div key={m.term} className="py-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-rose-600">"{m.term}"</span>
                  <span className="text-slate-500 font-medium">{m.category}</span>
                </div>
                <div className="text-slate-600">{m.reason}</div>
                <div className="text-emerald-700 font-medium">
                  Safe Replacement: <strong>{m.suggestion}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 27. Refund / Exchange Policy Text Generator
// ---------------------------------------------------------------------------
export function RefundExchangePolicyTool() {
  const [storeName, setStoreName] = useState('SellersKit Goods Co.');
  const [supportEmail, setSupportEmail] = useState('support@sellerskit.online');
  const [returnWindowDays, setReturnWindowDays] = useState(30);
  const [returnShippingPayer, setReturnShippingPayer] = useState<'customer' | 'free'>('free');
  const [restockingFeePct, setRestockingFeePct] = useState(0);
  const [allowExchanges, setAllowExchanges] = useState(true);
  const [copied, setCopied] = useState(false);

  const policyText = `RETURN, REFUND & EXCHANGE POLICY — ${storeName.toUpperCase()}

1. ${returnWindowDays}-Day Return Eligibility Window
We offer a ${returnWindowDays}-day return window, which means you have ${returnWindowDays} calendar days after receiving your item to request a return or exchange. To be eligible, your item must be in the same condition that you received it: unworn or unused, with original tags attached, and in its original packaging.

2. How to Initiate a Return
To start a return, contact our team at ${supportEmail} with your Order Number. Once your return is approved, we will provide return instructions${
    returnShippingPayer === 'free'
      ? ' and a prepaid return shipping label at no cost to you.'
      : '. Customers are responsible for return shipping postage unless the item arrived damaged or defective.'
  }

3. ${allowExchanges ? 'Fast Size & Variant Exchanges' : 'Exchange Policy'}
${
  allowExchanges
    ? 'Need a different size or color? We offer complimentary exchanges on eligible domestic orders. Indicate your replacement item when contacting support so we can reserve your exchange stock immediately.'
    : 'We do not process direct item exchanges; please return your original item for a refund and place a new order.'
}

4. Refunds & Processing Timeline
We will notify you once we have received and inspected your return. If approved, you will be automatically refunded on your original payment method within 3–5 business days.${
    restockingFeePct > 0
      ? ` Please note that a ${restockingFeePct}% restocking fee applies to non-defective cash refunds.`
      : ' We charge zero restocking fees ($0) on eligible returns.'
  }

5. Non-Returnable Exceptions
Final clearance items, digital gift cards, and opened personal care goods cannot be returned unless defective upon arrival.`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Store / Brand Name</label>
          <input
            type="text"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Support Email</label>
          <input
            type="text"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 tabular-nums">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Return Window (Days)
            </label>
            <input
              type="number"
              value={returnWindowDays}
              onChange={(e) => setReturnWindowDays(parseInt(e.target.value, 10) || 30)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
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
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Return Shipping Label Payer
          </label>
          <select
            value={returnShippingPayer}
            onChange={(e) => setReturnShippingPayer(e.target.value as 'customer' | 'free')}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="free">Store provides free prepaid return label</option>
            <option value="customer">Customer pays return shipping</option>
          </select>
        </div>
        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={allowExchanges}
            onChange={(e) => setAllowExchanges(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600"
          />
          Offer free product exchanges
        </label>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Generated Store Return & Refund Policy
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(policyText);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <button
              type="button"
              onClick={() => downloadTXT('sellerkit-return-refund-policy.txt', policyText)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download .TXT
            </button>
          </div>
        </div>
        <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs font-sans whitespace-pre-wrap text-slate-800 leading-relaxed max-h-80 overflow-y-auto">
          {policyText}
        </pre>
      </div>
    </div>
  );
}
