import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Search,
  X,
} from 'lucide-react';
import { AppRoute, CategorySlug, GuideDefinition, ToolCategory } from '../types/sellerkit';
import { TOOLS_CATALOG, CATEGORY_META, getToolBySlug, getToolCtaLabel } from '../data/toolsCatalog';
import { GUIDES_CATALOG, getGuideBySlug } from '../data/guidesData';
import { ToolIcon } from './ToolIcon';

const GUIDE_CTA_MAP: Record<string, string> = {
  'break-even-roas-formula': 'Read Break-Even ROAS Guide →',
  'dimensional-weight-dim-guide': 'Read DIM Weight Divisors Guide →',
  'safety-stock-and-eoq-guide': 'Read Safety Stock & EOQ Guide →',
  'marketplace-fees-comparison': 'Read 2026 Marketplace Fees Guide →',
};

// ---------------------------------------------------------------------------
// All 30 Tools Directory (/tools)
// ---------------------------------------------------------------------------
export function ToolsDirectoryPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | ToolCategory>('All');

  const categories: CategorySlug[] = [
    'profit-pricing',
    'shipping-labels',
    'catalog-csv',
    'listing-seo',
  ];

  const filteredBySearch = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      if (activeCat !== 'All' && tool.category !== activeCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.platforms.some((p) => p.toLowerCase().includes(q)) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCat]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'home' });
                }}
                className="hover:text-slate-900 font-medium"
              >
                SellersKit Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-900 font-semibold">
              Tools Directory
            </li>
          </ol>
        </nav>
        <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 pt-1">
          Complete Directory · 30 Client-Side Utilities
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          All 30 E-Commerce Seller Tools &amp; Calculators
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Every calculator, 4×6 thermal label cropper, 30-up FNSKU barcode sheet generator, and
          Shopify variant CSV builder runs 100% locally in your browser with zero file uploads.
        </p>

        {/* Instant Directory Search + Category Filter Bar */}
        <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md flex items-center bg-white border border-slate-300 rounded-xl focus-within:ring-2 focus-within:ring-emerald-500">
            <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
            <input
              type="search"
              aria-label="Search all 30 seller tools in directory"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 30 tools by name, platform, or keyword..."
              className="w-full px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear directory filter"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/75 rounded-xl w-fit">
            {(
              [
                'All',
                'Profit & Pricing',
                'Shipping & Labels',
                'Catalog & CSV',
                'Listing & SEO',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeCat === cat
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredBySearch.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <div className="text-base font-bold text-slate-900">
            No tools matched "{query}"
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCat('All');
            }}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        categories.map((catSlug) => {
          const meta = CATEGORY_META[catSlug];
          const tools = filteredBySearch.filter((t) => t.categorySlug === catSlug);
          if (tools.length === 0) return null;
          return (
            <section key={catSlug} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {meta.name} ({tools.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{meta.description}</p>
                </div>
                <a
                  href={`/categories/${catSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: catSlug });
                  }}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 shrink-0"
                >
                  Explore {meta.name} Hub <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.map((tool) => (
                  <a
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ view: 'tool', slug: tool.slug });
                    }}
                    className="text-left bg-white border border-slate-200 hover:border-emerald-500/70 rounded-xl p-5 transition-all flex flex-col justify-between group"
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
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
                        {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3 h-3" />
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded">
                        Browser-only
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          );
        })
      )}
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
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'home' });
                }}
                className="hover:text-slate-900 font-medium"
              >
                SellersKit Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a
                href="/tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'tools' });
                }}
                className="hover:text-slate-900 font-medium"
              >
                Tools Directory
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-900 font-semibold">
              {meta.name}
            </li>
          </ol>
        </nav>
        <div className="text-xs font-semibold text-emerald-700">SellersKit Category Hubs</div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{meta.name} Tools</h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">{meta.description}</p>
      </div>

      {/* Category Switcher Links */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-200/70 rounded-xl w-fit">
        {categories.map((catSlug) => {
          const cMeta = CATEGORY_META[catSlug];
          const count = TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug).length;
          return (
            <a
              key={catSlug}
              href={`/categories/${catSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'categories', categorySlug: catSlug });
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                selected === catSlug
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {cMeta.name} ({count})
            </a>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <a
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'tool', slug: tool.slug });
            }}
            className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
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
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
                {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3 h-3" />
              </span>
              <span className="px-2 py-0.5 text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded">
                Browser-only
              </span>
            </div>
          </a>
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
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'home' });
                }}
                className="hover:text-slate-900 font-medium"
              >
                SellersKit Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-900 font-semibold">
              Seller Reference Guides
            </li>
          </ol>
        </nav>
        <div className="text-xs font-semibold text-emerald-700 pt-1">
          E-Commerce Operations &amp; Unit Economics Reference
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Practical Guides &amp; Seller Tutorials
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Answer-first technical guides with exact mathematical formulas, carrier volumetric
          tables, and worked unit-economics examples.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GUIDES_CATALOG.map((g) => (
          <a
            key={g.slug}
            href={`/guides/${g.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'guide', slug: g.slug });
            }}
            className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-6 transition-colors flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-emerald-700">{g.category}</span>
                <span>·</span>
                <span>{g.readTime}</span>
                <span>·</span>
                <span className="font-mono text-[11px] text-slate-700">
                  Last Updated: Dec 4, 2026
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {g.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{g.subtitle}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>{GUIDE_CTA_MAP[g.slug] || `Read ${g.title} →`}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function GuideDetailView({
  slug,
  guide: providedGuide,
  onNavigate,
}: {
  slug?: string;
  guide?: GuideDefinition;
  onNavigate: (route: AppRoute) => void;
}) {
  const guide = providedGuide || (slug ? getGuideBySlug(slug) : undefined) || GUIDES_CATALOG[0];
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'home' });
              }}
              className="hover:text-slate-900 font-medium"
            >
              SellersKit Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'guides' });
              }}
              className="hover:text-slate-900 font-medium inline-flex items-center gap-1"
            >
              Seller Reference Guides
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-900 font-semibold">
            {guide.title}
          </li>
        </ol>
      </nav>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-emerald-700">{guide.category}</span>
            <span>·</span>
            <span>{guide.readTime}</span>
            <span>·</span>
            <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[11px] text-slate-800">
              Last Updated: December 4, 2026
            </span>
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

        {/* Guide FAQs */}
        {guide.faqs.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 gap-4">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <h3 className="text-sm font-bold text-slate-900 mb-1">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Calculators Linked */}
        <div className="pt-6 border-t border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Launch Interactive Calculators for This Guide
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.relatedToolSlugs.map((slug) => {
              const t = getToolBySlug(slug);
              if (!t) return null;
              return (
                <a
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'tool', slug: t.slug });
                  }}
                  className="text-left p-3.5 border border-slate-200 hover:border-emerald-500 rounded-lg flex items-center justify-between group"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500">{t.category}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0" />
                </a>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AdSense Trust & Policy Pages (/about, /privacy-policy, /terms, /disclaimer, /contact)
// ---------------------------------------------------------------------------
export function AboutPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
        <ol className="flex items-center gap-2">
          <li>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'home' });
              }}
              className="hover:text-slate-900 font-medium"
            >
              SellersKit Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-900 font-semibold">
            About SellersKit
          </li>
        </ol>
      </nav>

      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-emerald-700">
              About SellersKit · Platform Ownership, Architecture &amp; Formula Governance
            </span>
            <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md font-mono text-xs text-slate-800">
              Last Updated: December 4, 2026
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Built for E-Commerce Sellers Who Value Speed, Precision &amp; Data Privacy
          </h1>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            <strong>SellersKit</strong> (accessible at{' '}
            <a
              href="https://sellerskit.online"
              className="font-mono text-emerald-800 underline hover:text-emerald-950"
            >
              sellerskit.online
            </a>
            ) is an independent, browser-native suite of 30 client-side tools built for marketplace
            operators, brand founders, and fulfillment teams selling across Amazon FBA, Shopify,
            Etsy, eBay, TikTok Shop, and WooCommerce.
          </p>
        </div>

        {/* 1. Who Builds and Maintains SellersKit */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            1. Who Builds and Maintains SellersKit
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            SellersKit is designed, engineered, and maintained by{' '}
            <strong>Abdullah Tunio</strong> (Web Designer &amp; Developer specializing in React,
            TypeScript, and SEO-friendly web applications). SellersKit was built to give e-commerce
            sellers fast, private, 100% client-side tools—including 4×6&quot; thermal label
            cropping, 30-up Code-128 FNSKU barcode sheets, Break-Even ROAS modeling, and profit
            &amp; CSV utilities—without uploading sensitive business files to external servers or
            paying for bloated subscriptions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
              <div className="text-xs font-bold text-slate-900">
                Connect with the Creator
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Follow product updates, discuss web engineering, or connect directly with Abdullah
                Tunio on LinkedIn:
              </p>
              <a
                href="https://www.linkedin.com/in/abdullah-tunio-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 hover:text-emerald-950 underline pt-1"
              >
                linkedin.com/in/abdullah-tunio-dev <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
              <div className="text-xs font-bold text-slate-900">
                Direct Support Contact
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Sellers, logistics managers, and auditors can reach out directly for fee schedule
                updates, bug reports, or new tool requests:
              </p>
              <a
                href="mailto:contact@sellerskit.online"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 hover:text-emerald-950 underline pt-1"
              >
                contact@sellerskit.online <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. Why SellersKit Uses 100% Client-Side Browser Execution */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            2. Why SellersKit Uses 100% Client-Side Browser Execution for Seller Privacy
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            E-commerce merchants handle highly sensitive operational data every day: shipping labels
            contain customer names and residential addresses (Personally Identifiable Information),
            product images contain camera EXIF metadata, and profit/P&amp;L calculators require
            confidential supplier Cost of Goods Sold (COGS) and ad spend data.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h3 className="text-sm font-bold text-slate-900">Zero Server Uploads</h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                PDF label cropping, Avery 5160 address formatting, and image EXIF stripping execute
                locally in your browser memory via Web APIs, HTML5 Canvas, <code>pdf-lib</code>,{' '}
                <code>jsPDF</code>, and <code>JSZip</code>.
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h3 className="text-sm font-bold text-slate-900">Confidential Unit Economics</h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Your supplier pricing, SKU matrices, and monthly store P&amp;L inputs are computed
                in local JavaScript state and are never transmitted to or stored in a remote
                database.
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h3 className="text-sm font-bold text-slate-900">Verifiable Network Isolation</h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                You can open your browser’s Developer Tools (<code>Network</code> tab) while
                cropping a PDF or exporting a CSV to verify that zero external file upload requests
                occur.
              </p>
            </div>
          </div>
        </section>

        {/* 3. How Calculation Formulas & Reference Guides Are Maintained */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            3. How Calculation Formulas &amp; Reference Guides Are Maintained
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Every calculator in SellersKit displays its exact mathematical formula and a worked
            numeric example directly below the interactive workspace so sellers never have to rely
            on a &quot;black box.&quot; Because marketplace referral fees and carrier dimensional
            divisors can vary by product category or negotiated contract, every preset in SellersKit
            includes unlocked input fields so you can override any percentage, per-order fee, or
            divisor at any time.
          </p>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-800">
                  <th className="py-2.5 px-3">Operational Domain</th>
                  <th className="py-2.5 px-3">Mathematical Standard &amp; Baseline Used</th>
                  <th className="py-2.5 px-3">Last Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    Marketplace Referral &amp; Payment Fees
                  </td>
                  <td className="py-2.5 px-3">
                    Published baseline schedules for Amazon (15%), Etsy (6.5% + payment + $0.20),
                    eBay (13.25% + $0.30), TikTok Shop (6% + $0.30), and Shopify (2.9% + $0.30) with
                    custom override inputs.
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-800">
                    December 4, 2026
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    Break-Even ROAS &amp; Contribution Margin
                  </td>
                  <td className="py-2.5 px-3">
                    <code>Break-Even ROAS = Selling Price / Pre-Ad Unit Contribution Margin</code>;
                    <code>Break-Even ACOS % = Pre-Ad Margin %</code>.
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-800">
                    December 4, 2026
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    Carrier Dimensional Weight (DIM)
                  </td>
                  <td className="py-2.5 px-3">
                    Volumetric divisors: UPS/FedEx Domestic (<code>139 in³/lb</code>), USPS (
                    <code>166 in³/lb</code>), and DHL Express Metric (<code>5,000 cm³/kg</code>).
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-800">
                    December 4, 2026
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    Inventory Safety Stock, ROP &amp; EOQ
                  </td>
                  <td className="py-2.5 px-3">
                    Max-lead-time demand buffer formula for Safety Stock &amp; Reorder Point;
                    Wilson EOQ formula <code>sqrt((2 × D × S) / H)</code>.
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-800">
                    December 4, 2026
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    GS1 Barcode &amp; Thermal Label Geometry
                  </td>
                  <td className="py-2.5 px-3">
                    4×6&quot; thermal output at <code>288 × 432 pt</code> (72 DPI PDF box), Avery
                    5160 30-up sheet layout, Code-128 FNSKU, and GS1 Modulo-10 check digits.
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-800">
                    December 4, 2026
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'tools' });
            }}
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg"
          >
            Explore All 30 Seller Tools
          </a>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'guides' });
            }}
            className="px-5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg"
          >
            Read Technical Reference Guides
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'contact' });
            }}
            className="px-5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-emerald-700">
            Privacy &amp; Client-Side Data Protection Policy
          </span>
          <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md font-mono text-xs text-slate-800">
            Last Updated: December 4, 2026
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Privacy Policy — 100% Client-Side Processing Guarantee
        </h1>
        <p>
          At <strong>SellersKit</strong> (<span className="font-mono">sellerskit.online</span>),
          protecting merchant confidentiality, customer shipping PII, supplier pricing, and
          financial store metrics is our foundational architecture.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          1. Zero Server Uploads for Files, PDFs, Images &amp; Financial Inputs
        </h2>
        <p>
          All 30 tools on SellersKit—including the 4×6 Thermal Shipping Label Cropper, Avery 5160
          Address Label Generator, Invoice/Packing Slip PDF Generator, Bulk Product Image EXIF
          Stripper, Variant CSV Generator, and Monthly Store P&amp;L Builder—execute strictly inside
          your web browser using local JavaScript, HTML5 Canvas, pdf-lib, jsPDF, JsBarcode, and
          JSZip. Your files and financial numbers are <strong>never uploaded to our servers</strong>.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          2. Cookies, Analytics &amp; Google AdSense Disclosures
        </h2>
        <p>
          We may utilize standard web analytics and third-party advertising networks (including
          Google AdSense) that use cookies, web beacons, or similar technologies to serve relevant
          advertisements and measure aggregate page traffic. Google’s use of advertising cookies
          enables it and its partners to serve ads to users based on their visit to this site
          and/or other sites on the Internet. Users may opt out of personalized advertising by
          visiting Google Ads Settings (<span className="font-mono">adssettings.google.com</span>).
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Local Ephemeral Memory</h2>
        <p>
          When you close or refresh your browser tab, temporary file buffers created via
          <code> URL.createObjectURL()</code> are released from your local device memory
          automatically.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">4. Privacy &amp; Data Contact</h2>
        <p>
          If you have any questions about this Privacy Policy or our client-side architecture,
          contact us at{' '}
          <a
            href="mailto:contact@sellerskit.online"
            className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            contact@sellerskit.online
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-emerald-700">Terms of Use</span>
          <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md font-mono text-xs text-slate-800">
            Last Updated: December 4, 2026
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          SellersKit Terms of Service
        </h1>
        <p>
          By accessing and using SellersKit (<span className="font-mono">sellerskit.online</span>),
          you agree to these Terms of Service. SellersKit provides client-side calculation
          utilities, document formatters, and educational reference guides on an &quot;as-is&quot;
          and &quot;as-available&quot; basis without warranties of any kind.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          1. Merchant Verification Responsibility
        </h2>
        <p>
          Before submitting bulk CSV imports, printing production runs of barcode labels, or
          committing advertising budgets, sellers are responsible for verifying generated files,
          barcodes, and unit-economics assumptions against their active marketplace or carrier
          account.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">
          2. Permitted Commercial Use
        </h2>
        <p>
          You are granted a free, non-exclusive license to use all PDFs, CSVs, ZIP archives, policy
          texts, and promo codes generated by SellersKit in your commercial e-commerce operations.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Support &amp; Inquiries</h2>
        <p>
          Questions regarding these Terms of Service may be directed to{' '}
          <a
            href="mailto:contact@sellerskit.online"
            className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            contact@sellerskit.online
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-amber-800">
            Regulatory &amp; Rate Disclaimer
          </span>
          <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md font-mono text-xs text-slate-800">
            Last Updated: December 4, 2026
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Marketplace Fee, Carrier Rate &amp; Tax Disclaimer
        </h1>
        <p>
          Marketplace referral fee schedules (Amazon, Etsy, eBay, TikTok Shop, Shopify), carrier
          dimensional weight divisors (UPS, FedEx, USPS, DHL), and foreign exchange rates change
          periodically and may vary by seller tier, product category, or negotiated contract.
        </p>
        <p>
          All preset values in SellersKit (<span className="font-mono">sellerskit.online</span>) are
          provided as convenient starting estimates and can be customized directly in every tool
          workspace. SellersKit does not provide certified public accounting (CPA), tax, or legal
          advice, and is an independent utility suite not affiliated with or endorsed by Amazon,
          Shopify, Etsy, eBay, TikTok, or Avery. For rate or formula inquiries, contact{' '}
          <a
            href="mailto:contact@sellerskit.online"
            className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            contact@sellerskit.online
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feature Request');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    subject: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMessage('Please complete your name, email address, and message before submitting.');
      return;
    }

    // If honeypot is filled, silently drop
    if (honey) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact@sellerskit.online', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
          _subject: 'New SellersKit Contact Form Message',
          _template: 'table',
          _honey: honey,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(
          data.message ||
            'Unable to send message right now. Please try again or email contact@sellerskit.online directly.'
        );
      }

      setSubmittedInfo({
        name: name.trim(),
        email: email.trim(),
        subject,
      });
      setName('');
      setEmail('');
      setSubject('Tool Feature Request');
      setMessage('');
      setHoney('');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Network error while submitting form. You can also email us directly at contact@sellerskit.online.'
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold text-emerald-700">
            Support, Formula Verification &amp; Seller Feedback
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Contact SellersKit
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">
            Have a question, marketplace fee schedule update, bug report, or new client-side seller
            tool request? Reach out directly via our official contact email, connect with creator
            Abdullah Tunio on LinkedIn, or use the contact form below.
          </p>
        </div>

        {/* Direct Contact Channels & Response SLA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Official Contact Email</div>
            <a
              href="mailto:contact@sellerskit.online"
              className="block font-mono text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-950 underline break-all"
            >
              contact@sellerskit.online
            </a>
            <p className="text-xs text-slate-600">
              Direct inbox for support, privacy questions, and marketplace fee updates.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Expected Response Time</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900">
              1–2 Business Days (24–48 hrs)
            </div>
            <p className="text-xs text-slate-600">
              Reviewed Monday through Friday for all seller inquiries and tool feedback.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Connect with the Creator</div>
            <a
              href="https://www.linkedin.com/in/abdullah-tunio-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline break-all"
            >
              linkedin.com/in/abdullah-tunio-dev
            </a>
            <p className="text-xs text-slate-600">
              Connect with Abdullah Tunio (Web Designer &amp; Developer) on LinkedIn.
            </p>
          </div>
        </div>

        {status === 'success' && submittedInfo ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              Message Sent Successfully — Thank You, {submittedInfo.name}!
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              Your <strong>{submittedInfo.subject}</strong> message from{' '}
              <span className="font-mono font-semibold">{submittedInfo.email}</span> has been
              delivered to <span className="font-mono font-semibold">contact@sellerskit.online</span>
              . Our team typically responds within 1–2 business days.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setSubmittedInfo(null);
                }}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Send Another Message
              </button>
              <a
                href="mailto:contact@sellerskit.online"
                className="text-xs font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
              >
                contact@sellerskit.online
              </a>
            </div>
          </div>
        ) : (
          <form
            action="https://formsubmit.co/ajax/contact@sellerskit.online"
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-4 pt-2"
          >
            <h2 className="text-base font-bold text-slate-900">Send a Message or Tool Request</h2>

            {/* FormSubmit Hidden Configuration Fields */}
            <input type="hidden" name="_subject" value="New SellersKit Contact Form Message" />
            <input type="hidden" name="_template" value="table" />
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {status === 'error' && errorMessage && (
              <div
                role="alert"
                className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold rounded-lg space-y-1"
              >
                <div>{errorMessage}</div>
                <div>
                  Fallback direct email:{' '}
                  <a
                    href="mailto:contact@sellerskit.online"
                    className="font-mono underline hover:text-rose-950"
                  >
                    contact@sellerskit.online
                  </a>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  required
                  disabled={status === 'submitting'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm disabled:opacity-60"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  disabled={status === 'submitting'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm disabled:opacity-60"
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                Inquiry Subject
              </label>
              <select
                id="c-subject"
                name="subject"
                disabled={status === 'submitting'}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm bg-white disabled:opacity-60"
              >
                <option value="Tool Feature Request">Tool Feature Request</option>
                <option value="Marketplace Fee Update">Marketplace Fee Update</option>
                <option value="Thermal / Barcode Label Help">Thermal / Barcode Label Help</option>
                <option value="Formula Verification / Bug Report">
                  Formula Verification / Bug Report
                </option>
                <option value="General Feedback">General Feedback</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                Message *
              </label>
              <textarea
                id="c-msg"
                name="message"
                rows={4}
                required
                disabled={status === 'submitting'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your e-commerce workflow, fee update, or tool request..."
                className="w-full p-3.5 border border-slate-300 rounded-lg text-sm disabled:opacity-60"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-700/70 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:cursor-wait"
              >
                {status === 'submitting' ? 'Submitting...' : 'Send Message'}
              </button>
              <span className="text-xs text-slate-700">
                Or email directly:{' '}
                <a
                  href="mailto:contact@sellerskit.online"
                  className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
                >
                  contact@sellerskit.online
                </a>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Clean 404 / Not Found View for Unknown or Invalid Routes
// ---------------------------------------------------------------------------
export function NotFoundPage({
  requestedPath,
  onNavigate,
}: {
  requestedPath: string;
  onNavigate: (route: AppRoute) => void;
}) {
  const featuredTools = TOOLS_CATALOG.slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-semibold">
          HTTP 404 · Route Not Found
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Page or Seller Tool Not Found
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          We couldn’t find a tool, category, or guide matching{' '}
          <code className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-xs text-slate-800">
            {requestedPath}
          </code>
          . Use the links below to return to the SellersKit dashboard or launch any of our 30
          client-side e-commerce tools.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'home' });
            }}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to SellersKit Home
          </a>
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'tools' });
            }}
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
          >
            Browse All 30 Seller Tools
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'guides' });
            }}
            className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg"
          >
            Read Formula Guides
          </a>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Popular Client-Side E-Commerce Seller Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <a
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'tool', slug: tool.slug });
              }}
              className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-4 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="text-xs text-slate-500 mb-1 tabular-nums">
                  {tool.category} · <span className="font-mono">#{tool.number}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {tool.shortDescription}
                </p>
              </div>
              <div className="mt-3 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Launch {tool.name} <ArrowRight className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
