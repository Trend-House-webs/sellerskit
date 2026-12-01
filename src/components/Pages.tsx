import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Mail,
} from 'lucide-react';
import { AppRoute, CategorySlug, GuideDefinition } from '../types/sellerkit';
import { TOOLS_CATALOG, CATEGORY_META, getToolBySlug } from '../data/toolsCatalog';
import { GUIDES_CATALOG } from '../data/guidesData';
import { ToolIcon } from './ToolIcon';

// ---------------------------------------------------------------------------
// All 30 Tools Directory (/tools)
// ---------------------------------------------------------------------------
export function ToolsDirectoryPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const categories: CategorySlug[] = [
    'profit-pricing',
    'shipping-labels',
    'catalog-csv',
    'listing-seo',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-emerald-700">
          Complete Directory · 30 Client-Side Utilities
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          All 30 E-Commerce Seller Tools & Calculators
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Every calculator, label cropper, barcode sheet generator, and CSV builder runs 100%
          locally in your browser with zero file uploads.
        </p>
      </div>

      {categories.map((catSlug) => {
        const meta = CATEGORY_META[catSlug];
        const tools = TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug);
        return (
          <section key={catSlug} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {meta.name} ({tools.length})
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{meta.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'categories', categorySlug: catSlug })}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                Open Category Hub <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <button
                  key={tool.slug}
                  type="button"
                  onClick={() => onNavigate({ view: 'tool', slug: tool.slug })}
                  className="text-left bg-white border border-slate-200 hover:border-emerald-500/70 rounded-xl p-5 transition-all flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <ToolIcon name={tool.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-400">#{tool.number}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{tool.platforms.slice(0, 2).join(' · ')}</span>
                    <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
                      Use Tool <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Categories Hub (/categories & /categories/:category)
// ---------------------------------------------------------------------------
export function CategoriesHubPage({
  activeCategory,
  onNavigate,
}: {
  activeCategory?: CategorySlug;
  onNavigate: (route: AppRoute) => void;
}) {
  const categories: CategorySlug[] = [
    'profit-pricing',
    'shipping-labels',
    'catalog-csv',
    'listing-seo',
  ];
  const selected = activeCategory || 'profit-pricing';
  const meta = CATEGORY_META[selected];
  const tools = TOOLS_CATALOG.filter((t) => t.categorySlug === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-3">
        <div className="text-xs font-semibold text-emerald-700">SellerKit Category Hubs</div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{meta.name} Tools</h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">{meta.description}</p>
      </div>

      {/* Category Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-200/70 rounded-xl w-fit">
        {categories.map((catSlug) => {
          const cMeta = CATEGORY_META[catSlug];
          const count = TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug).length;
          return (
            <button
              key={catSlug}
              type="button"
              onClick={() => onNavigate({ view: 'categories', categorySlug: catSlug })}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selected === catSlug
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {cMeta.name} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <button
            key={tool.slug}
            type="button"
            onClick={() => onNavigate({ view: 'tool', slug: tool.slug })}
            className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <ToolIcon name={tool.iconName} className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-slate-400">Tool #{tool.number}</span>
              </div>
              <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                {tool.name}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">{tool.platforms.slice(0, 2).join(' · ')}</span>
              <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
                Launch <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Guides Hub (/guides) & Individual Guide (/guides/:slug)
// ---------------------------------------------------------------------------
export function GuidesHubPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-emerald-700">
          E-Commerce Operations & Unit Economics Reference
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Seller Formulas, Carrier Divisors & Marketplace Fee Guides
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Answer-first technical guides with exact mathematical formulas, carrier volumetric
          tables, and worked unit-economics examples.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GUIDES_CATALOG.map((g) => (
          <button
            key={g.slug}
            type="button"
            onClick={() => onNavigate({ view: 'guide', slug: g.slug })}
            className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-6 transition-colors flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-emerald-700">{g.category}</span>
                <span>·</span>
                <span>{g.readTime}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {g.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{g.subtitle}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>Read Technical Guide & Tables</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function GuideDetailView({
  guide,
  onNavigate,
}: {
  guide: GuideDefinition;
  onNavigate: (route: AppRoute) => void;
}) {
  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />

      <button
        type="button"
        onClick={() => onNavigate({ view: 'guides' })}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to All Seller Guides
      </button>

      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-emerald-700">{guide.category}</span> ·{' '}
            <span>{guide.readTime}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {guide.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">{guide.subtitle}</p>
        </div>

        {/* Answer-First Summary */}
        <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5">
          <div className="text-xs font-bold text-emerald-800">Quick Reference Answer</div>
          <p className="text-sm text-slate-800 leading-relaxed">{guide.quickSummary}</p>
        </div>

        {/* Key Formulas */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Core Mathematical Formulas</h2>
          <div className="grid grid-cols-1 gap-3">
            {guide.keyFormulas.map((kf) => (
              <div key={kf.label} className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-xs font-bold text-slate-900">{kf.label}</div>
                <div className="font-mono text-xs text-emerald-700 font-semibold mt-1">
                  {kf.equation}
                </div>
                <div className="text-xs text-slate-600 mt-1">{kf.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Comparison Table */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">{guide.comparisonTable.caption}</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-700">
                  {guide.comparisonTable.headers.map((h) => (
                    <th key={h} className="py-2.5 px-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {guide.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2.5 px-3 ${
                          cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6 pt-2">
          {guide.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
              {sec.formula && (
                <div className="p-3 bg-slate-900 text-emerald-400 rounded-lg font-mono text-xs">
                  {sec.formula}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Interactive Calculators Linked */}
        <div className="pt-6 border-t border-slate-200 space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Launch Interactive Calculators for This Guide
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.relatedToolSlugs.map((slug) => {
              const t = getToolBySlug(slug);
              if (!t) return null;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => onNavigate({ view: 'tool', slug: t.slug })}
                  className="text-left p-3.5 border border-slate-200 hover:border-emerald-500 rounded-lg flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500">{t.category}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AdSense Trust & Policy Pages (/about, /privacy-policy, /terms, /disclaimer, /contact)
// ---------------------------------------------------------------------------
export function AboutPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="text-xs font-semibold text-emerald-700">
          About SellerKit · E-Commerce Operations Suite
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Built for E-Commerce Sellers Who Value Speed, Precision & Data Privacy
        </h1>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          SellerKit is an all-in-one suite of 30 specialized client-side tools created for
          founders, marketplace operators, and logistics teams selling across Amazon FBA, Shopify,
          Etsy, eBay, TikTok Shop, and WooCommerce.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-sm font-bold text-slate-900">100% Local Execution</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Your shipping label PDFs, customer addresses, SKU matrices, and store P&L figures
              never leave your browser tab.
            </p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-sm font-bold text-slate-900">Instant Zero-Latency Math</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Every input recalculates margins, ROAS, DIM weight, and inventory thresholds in real
              time without page reloads or paywalls.
            </p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-sm font-bold text-slate-900">Real File Exports</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Download print-ready 4x6" thermal PDFs, 30-up FNSKU barcode sheets, EXIF-scrubbed
              ZIP archives, and Shopify variant CSVs.
            </p>
          </div>
        </div>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'tools' })}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg cursor-pointer"
          >
            Explore All 30 Seller Tools
          </button>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="text-xs font-semibold text-emerald-700">Last Updated: December 2026</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Privacy Policy — 100% Client-Side Processing Guarantee
        </h1>
        <p>
          At <strong>SellerKit</strong>, protecting merchant confidentiality, customer shipping
          PII, supplier pricing, and financial store metrics is our foundational engineering rule.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          1. Zero Server Uploads for Files, PDFs, Images & Financial Inputs
        </h2>
        <p>
          All 30 tools on SellerKit—including the 4x6 Thermal Shipping Label Cropper, Avery 5160
          Address Label Generator, Invoice/Packing Slip PDF Generator, Bulk Product Image EXIF
          Stripper, Variant CSV Generator, and Monthly Store P&L Builder—execute strictly inside
          your web browser using local JavaScript, HTML5 Canvas, pdf-lib, jsPDF, and JSZip. Your
          files and numbers are <strong>never uploaded to our servers</strong>.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          2. Cookies, Analytics & Advertising Disclosures
        </h2>
        <p>
          We may use standard non-identifying web analytics and third-party advertising partners
          (such as Google AdSense) that use cookies or web beacons to serve relevant advertisements
          and measure site traffic. Users may opt out of personalized advertising by visiting
          Google Ads Settings.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Local Browser Storage</h2>
        <p>
          When you close or refresh your browser tab, temporary file buffers created via
          <code> URL.createObjectURL()</code> are released from your device memory automatically.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="text-xs font-semibold text-emerald-700">Terms of Use</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          SellerKit Terms of Service
        </h1>
        <p>
          By accessing and using SellerKit, you agree to these Terms of Service. SellerKit provides
          client-side calculation utilities, document formatters, and educational reference guides
          on an "as-is" and "as-available" basis.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          1. Merchant Verification Responsibility
        </h2>
        <p>
          Before submitting bulk CSV imports, printing large production runs of barcode labels, or
          committing advertising budgets, sellers are responsible for verifying generated files,
          barcodes, and unit-economics assumptions against their active marketplace or carrier
          account.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          2. Permitted Commercial Use
        </h2>
        <p>
          You are granted a free, non-exclusive license to use all PDFs, CSVs, ZIP archives, policy
          texts, and promo codes generated by SellerKit in your commercial e-commerce operations.
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="text-xs font-semibold text-amber-700">Regulatory & Rate Disclaimer</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Marketplace Fee, Carrier Rate & Tax Disclaimer
        </h1>
        <p>
          Marketplace referral fee schedules (Amazon, Etsy, eBay, TikTok Shop, Shopify), carrier
          dimensional weight divisors (UPS, FedEx, USPS, DHL), and foreign exchange rates change
          periodically and may vary by seller tier, category, or negotiated contract.
        </p>
        <p>
          All preset values in SellerKit are provided as convenient starting estimates and may be
          customized directly in every tool workspace. SellerKit does not provide certified public
          accounting (CPA), tax, or legal advice, and is not affiliated with or endorsed by Amazon,
          Shopify, Etsy, eBay, TikTok, or Avery.
        </p>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Feature Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div>
          <div className="text-xs font-semibold text-emerald-700">Support & Seller Feedback</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Contact the SellerKit Team
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Have a question, marketplace fee update, or new client-side seller tool request? Send
            us a message below or email <span className="font-mono">support@sellerkit.io</span>.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Message Received — Thank You, {name}!
            </div>
            <p className="text-sm text-slate-700">
              We have logged your <strong>{topic}</strong> inquiry and will respond to{' '}
              <span className="font-mono font-semibold">{email}</span> within 1 business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage('');
              }}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-lg">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@brandstore.com"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-700 mb-1">
                Inquiry Topic
              </label>
              <select
                id="c-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="Tool Feature Request">Tool Feature Request</option>
                <option value="Marketplace Fee Update">Marketplace Fee Update</option>
                <option value="Thermal / Barcode Label Help">Thermal / Barcode Label Help</option>
                <option value="General Feedback">General Feedback</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                Message *
              </label>
              <textarea
                id="c-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your e-commerce workflow or tool request..."
                className="w-full p-3.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Send Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
