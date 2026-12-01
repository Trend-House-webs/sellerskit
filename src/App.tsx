import React, { useState, useEffect, useRef, useMemo, Suspense, lazy } from 'react';
import {
  Search,
  X,
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Lock,
  Sparkles,
  Calculator,
  Printer,
  FileSpreadsheet,
  FileCheck2,
} from 'lucide-react';
import { AppRoute, ToolCategory, CategorySlug } from './types/sellerkit';
import {
  TOOL_SUMMARIES,
  GUIDE_SUMMARIES,
  ToolSummary,
  getToolSummaryBySlug,
  getGuideSummaryBySlug,
  getToolCtaLabel,
  POPULAR_TOOL_SLUGS,
  HOMEPAGE_PREVIEW_SLUGS,
} from './data/catalogSummaries';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToolIcon } from './components/ToolIcon';
import { SeoHeadManager, routeToCanonicalPath } from './components/SeoHeadManager';

// Code-split all tools & secondary views so homepage initial JS payload stays minimal
const ToolWorkspaceView = lazy(() => import('./components/tools/ToolWorkspaceView'));
const ToolsDirectoryPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ToolsDirectoryPage }))
);
const CategoriesHubPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.CategoriesHubPage }))
);
const GuidesHubPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.GuidesHubPage }))
);
const GuideDetailView = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.GuideDetailView }))
);
const AboutPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.AboutPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.DisclaimerPage }))
);
const ContactPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.NotFoundPage }))
);

const VALID_CATEGORY_SLUGS: CategorySlug[] = [
  'profit-pricing',
  'shipping-labels',
  'catalog-csv',
  'listing-seo',
];

const GUIDE_CTA_LABELS: Record<string, string> = {
  'break-even-roas-formula': 'Read Break-Even ROAS Guide →',
  'dimensional-weight-dim-guide': 'Read DIM Weight Divisors Guide →',
  'safety-stock-and-eoq-guide': 'Read Safety Stock & EOQ Guide →',
  'marketplace-fees-comparison': 'Read 2026 Marketplace Fees Guide →',
};

function parseLocationToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  const rawPath = hash && hash.startsWith('/') ? hash : window.location.pathname || '/';
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '') return { view: 'home' };
  if (clean === '/tools') return { view: 'tools' };
  if (clean.startsWith('/tools/')) {
    const slug = clean.replace('/tools/', '');
    if (getToolSummaryBySlug(slug)) {
      return { view: 'tool', slug };
    }
    return { view: 'not-found', requestedPath: clean };
  }
  if (clean === '/categories') return { view: 'categories' };
  if (clean.startsWith('/categories/')) {
    const categorySlug = clean.replace('/categories/', '') as CategorySlug;
    if (VALID_CATEGORY_SLUGS.includes(categorySlug)) {
      return { view: 'categories', categorySlug };
    }
    return { view: 'not-found', requestedPath: clean };
  }
  if (clean === '/guides') return { view: 'guides' };
  if (clean.startsWith('/guides/')) {
    const slug = clean.replace('/guides/', '');
    if (getGuideSummaryBySlug(slug)) {
      return { view: 'guide', slug };
    }
    return { view: 'not-found', requestedPath: clean };
  }
  if (clean === '/about') return { view: 'about' };
  if (clean === '/privacy-policy') return { view: 'privacy-policy' };
  if (clean === '/terms') return { view: 'terms' };
  if (clean === '/disclaimer') return { view: 'disclaimer' };
  if (clean === '/contact') return { view: 'contact' };
  return { view: 'not-found', requestedPath: clean };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseLocationToRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ToolCategory>('All');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const browseSectionRef = useRef<HTMLElement | null>(null);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextPath = routeToCanonicalPath(nextRoute);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTriggerSearch = () => {
    if (route.view !== 'home') {
      navigate({ view: 'home' });
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      searchInputRef.current?.focus();
    }
  };

  useEffect(() => {
    const onPopState = () => setRoute(parseLocationToRoute());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleTriggerSearch();
        return;
      }
      if (
        e.key === '/' &&
        route.view === 'home' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [route.view]);

  const categoryCounts = useMemo(() => {
    return {
      All: TOOL_SUMMARIES.length,
      'Profit & Pricing': TOOL_SUMMARIES.filter((t) => t.category === 'Profit & Pricing').length,
      'Shipping & Labels': TOOL_SUMMARIES.filter((t) => t.category === 'Shipping & Labels').length,
      'Catalog & CSV': TOOL_SUMMARIES.filter((t) => t.category === 'Catalog & CSV').length,
      'Listing & SEO': TOOL_SUMMARIES.filter((t) => t.category === 'Listing & SEO').length,
    };
  }, []);

  const popularTools = useMemo(() => {
    return POPULAR_TOOL_SLUGS.map((slug) => getToolSummaryBySlug(slug)).filter(
      (t): t is ToolSummary => Boolean(t)
    );
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOL_SUMMARIES.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.platforms.some((p) => p.toLowerCase().includes(q)) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const browsePreviewTools = useMemo(() => {
    if (selectedCategory === 'All') {
      return HOMEPAGE_PREVIEW_SLUGS.map((slug) => getToolSummaryBySlug(slug))
        .filter((t): t is ToolSummary => Boolean(t))
        .slice(0, 12);
    }
    return TOOL_SUMMARIES.filter((t) => t.category === selectedCategory).slice(0, 12);
  }, [selectedCategory]);

  const homepageGuides = useMemo(() => {
    return GUIDE_SUMMARIES.slice(0, 4);
  }, []);

  const renderMainContent = () => {
    if (route.view !== 'home') {
      return (
        <Suspense
          fallback={
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
              <div className="min-h-[380px] bg-white border border-slate-200 rounded-xl p-8 flex items-center justify-center text-sm font-semibold text-slate-700">
                Loading SellersKit view...
              </div>
            </div>
          }
        >
          {route.view === 'tool' && (
            <ToolWorkspaceView slug={route.slug} onNavigate={navigate} />
          )}
          {route.view === 'tools' && <ToolsDirectoryPage onNavigate={navigate} />}
          {route.view === 'categories' && (
            <CategoriesHubPage activeCategory={route.categorySlug} onNavigate={navigate} />
          )}
          {route.view === 'guides' && <GuidesHubPage onNavigate={navigate} />}
          {route.view === 'guide' && (
            <GuideDetailView slug={route.slug} onNavigate={navigate} />
          )}
          {route.view === 'about' && <AboutPage onNavigate={navigate} />}
          {route.view === 'privacy-policy' && <PrivacyPolicyPage />}
          {route.view === 'terms' && <TermsPage />}
          {route.view === 'disclaimer' && <DisclaimerPage />}
          {route.view === 'contact' && <ContactPage />}
          {route.view === 'not-found' && (
            <NotFoundPage requestedPath={route.requestedPath} onNavigate={navigate} />
          )}
        </Suspense>
      );
    }

    // Default: Home View (`/`) — Lean DOM, Zero Opacity Delays, 100/100 WCAG AA Contrast
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* SECTION 1: HERO SECTION (FOCUSED & SCANNABLE) */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-900">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>30 Free Seller Tools · Client-Side Execution · No Sign-Up</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Free E-Commerce Seller Tools for Everyday Operations
          </h1>

          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Fast, privacy-first profit &amp; ROAS calculators, 4×6 thermal label croppers, FNSKU
            barcode sheets, and catalog CSV generators for Amazon, Shopify, Etsy, eBay, TikTok Shop,
            and WooCommerce.
          </p>

          {/* Prominent Search Bar with ⌘K Badge & High-Contrast Search Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchResults.length === 1) {
                navigate({ view: 'tool', slug: searchResults[0].slug });
              } else if (!searchQuery.trim()) {
                browseSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="relative max-w-2xl mx-auto flex items-center bg-white border-2 border-slate-900 rounded-xl shadow-2xs focus-within:ring-2 focus-within:ring-emerald-600 p-1.5"
          >
            <Search className="w-5 h-5 text-slate-600 ml-3 shrink-0" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Search 30 seller tools"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 30 seller tools..."
              className="w-full px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-600 bg-transparent focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setSearchQuery('')}
                className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block mr-2 px-2 py-0.5 text-xs font-mono font-semibold text-slate-700 bg-slate-100 border border-slate-300 rounded">
                ⌘K
              </kbd>
            )}
            <button
              type="submit"
              aria-label="Search seller tools"
              className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Instant Live Search Results Panel */}
          {searchQuery.trim().length > 0 && (
            <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl p-4 shadow-md text-left space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-700 border-b border-slate-100 pb-2">
                <span>
                  Found <strong className="text-slate-900">{searchResults.length}</strong> matching
                  tools for "{searchQuery}"
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-emerald-800 hover:underline font-semibold cursor-pointer"
                >
                  Clear search
                </button>
              </div>
              {searchResults.length === 0 ? (
                <div className="py-4 text-center text-xs text-slate-700">
                  No tools matched "{searchQuery}". Try keywords like "ROAS", "Thermal", "FNSKU",
                  "CSV", "DIM", or "P&amp;L".
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto">
                  {searchResults.map((tool) => (
                    <a
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ view: 'tool', slug: tool.slug });
                      }}
                      className="p-3 rounded-lg border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/30 transition-colors flex items-start justify-between gap-3 group"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-800">
                          {tool.name}
                        </div>
                        <div className="text-[11px] text-slate-600 mt-0.5">{tool.category}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quick Launch Links (5 Top Tools) — High Contrast WCAG AA */}
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-slate-700">
            <span className="font-semibold text-slate-700">Quick launch:</span>
            <a
              href="/tools/thermal-label-cropper"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tool', slug: 'thermal-label-cropper' });
              }}
              className="text-slate-800 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              4×6 Label Cropper
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href="/tools/marketplace-profit-calculator"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tool', slug: 'marketplace-profit-calculator' });
              }}
              className="text-slate-800 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              Marketplace Profit Calculator
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href="/tools/fnsku-barcode-30-up-sheet"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tool', slug: 'fnsku-barcode-30-up-sheet' });
              }}
              className="text-slate-800 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              FNSKU 30-Up Sheet
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href="/tools/variant-csv-generator"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tool', slug: 'variant-csv-generator' });
              }}
              className="text-slate-800 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              Variant CSV Generator
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href="/tools/break-even-roas-calculator"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tool', slug: 'break-even-roas-calculator' });
              }}
              className="text-slate-800 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              Break-Even ROAS
            </a>
          </div>

          {/* 4 Trust Micro-Badges */}
          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              Free to use
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              No sign-up required
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              In-browser processing
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              Zero server file uploads
            </span>
          </div>
        </section>

        {/* SECTION 2: CHOOSE A TOOL CATEGORY (4-CARD CATEGORY HUB GRID) */}
        <section aria-labelledby="heading-categories" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Workflow Hubs
              </div>
              <h2 id="heading-categories" className="text-xl sm:text-2xl font-bold text-slate-900">
                Choose a Tool Category
              </h2>
            </div>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories' });
              }}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1"
            >
              View Category Directory <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/categories/profit-pricing"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'profit-pricing' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-800 bg-slate-100 rounded-md tabular-nums">
                  13 Tools
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Profit &amp; Pricing
              </h3>
              <p className="text-xs text-slate-700 mt-1">Fees, ROAS, margins &amp; P&amp;L</p>
              <span className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800 inline-flex items-center gap-1">
                Explore Profit &amp; Pricing <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/categories/shipping-labels"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'shipping-labels' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <Printer className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-800 bg-slate-100 rounded-md tabular-nums">
                  7 Tools
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Shipping &amp; Labels
              </h3>
              <p className="text-xs text-slate-700 mt-1">
                4×6 labels, FNSKU, DIM &amp; packing slips
              </p>
              <span className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800 inline-flex items-center gap-1">
                Explore Shipping &amp; Labels <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/categories/catalog-csv"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'catalog-csv' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-800 bg-slate-100 rounded-md tabular-nums">
                  6 Tools
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Catalog &amp; CSV
              </h3>
              <p className="text-xs text-slate-700 mt-1">Variants, EXIF ZIP, SKUs &amp; inventory</p>
              <span className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800 inline-flex items-center gap-1">
                Explore Catalog &amp; CSV <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/categories/listing-seo"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'listing-seo' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-800 bg-slate-100 rounded-md tabular-nums">
                  4 Tools
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Listing &amp; SEO
              </h3>
              <p className="text-xs text-slate-700 mt-1">Char limits, SERP pixels &amp; compliance</p>
              <span className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800 inline-flex items-center gap-1">
                Explore Listing &amp; SEO <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </section>

        {/* SECTION 3: TOP UTILITIES — POPULAR TOOLS (CURATED 8-CARD GRID) */}
        <section aria-labelledby="heading-popular-tools" className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Top Utilities
              </div>
              <h2
                id="heading-popular-tools"
                className="text-xl sm:text-2xl font-bold text-slate-900"
              >
                Popular Tools
              </h2>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tools' });
              }}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1"
            >
              All 30 tools <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map((tool) => (
              <a
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: tool.slug });
                }}
                className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md truncate">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                    {tool.name}
                  </h3>

                  <p className="text-xs text-slate-700 mt-1.5 line-clamp-2 leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                <span className="mt-4 pt-3 border-t border-slate-100 font-semibold text-xs text-emerald-800 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 4: BROWSE TOOLS — EXPLORE BY CATEGORY (CAPPED AT 12 CARDS) */}
        <section
          ref={browseSectionRef}
          aria-labelledby="heading-browse-tools"
          className="space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Browse Tools
              </div>
              <h2
                id="heading-browse-tools"
                className="text-xl sm:text-2xl font-bold text-slate-900"
              >
                Explore by Category
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter preview tools by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl"
            >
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
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-800 hover:text-slate-950'
                  }`}
                >
                  {cat} ({categoryCounts[cat]})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {browsePreviewTools.map((tool) => {
              const isPopular = POPULAR_TOOL_SLUGS.includes(tool.slug);
              return (
                <a
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'tool', slug: tool.slug });
                  }}
                  className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-slate-700">{tool.category}</span>
                      <span
                        className={`px-2 py-0.5 text-[11px] font-semibold rounded-md ${
                          isPopular
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {isPopular ? 'Popular' : 'Essential'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      {tool.name}
                    </h3>

                    <p className="text-xs text-slate-700 mt-1.5 line-clamp-2 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-800 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded">
                      Browser-only
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Full-Width Directory CTA Banner Card */}
          <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Looking for our full 30-tool seller collection?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Explore our complete directory of all 30 free browser tools across Profit, Shipping,
                Catalog CSV, and Listing SEO with instant search and filtering.
              </p>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'tools' });
              }}
              className="px-5 py-3 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs sm:text-sm font-bold rounded-lg transition-colors inline-flex items-center justify-center gap-2 shrink-0"
            >
              Explore All 30 Tools in Directory <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* SECTION 5: CORE ARCHITECTURE — WHY SELLERSKIT? (4-CARD TRUST GRID) */}
        <section aria-labelledby="heading-why-sellerskit" className="space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Core Architecture
            </div>
            <h2
              id="heading-why-sellerskit"
              className="text-xl sm:text-2xl font-bold text-slate-900"
            >
              Why SellersKit?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-slate-900">100% Free</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                All 30 seller utilities are free to use with no subscriptions, paywalls, or usage
                caps.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-slate-900">Lightning Fast</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Instant calculations and file exports running natively in your browser with zero
                queue delays.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-slate-900">In-Browser Execution</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Your cost sheets, PDFs, barcodes, and customer addresses never leave your device.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-slate-900">Zero Sign-Up</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                No account creation, email capture, or login walls—open any tool and start
                immediately.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: KNOWLEDGE BASE — PRACTICAL GUIDES & SELLER TUTORIALS */}
        <section aria-labelledby="heading-knowledge-base" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Knowledge Base
              </div>
              <h2
                id="heading-knowledge-base"
                className="text-xl sm:text-2xl font-bold text-slate-900"
              >
                Practical Guides &amp; Seller Tutorials
              </h2>
            </div>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'guides' });
              }}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1"
            >
              View All Guides &amp; Tutorials <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homepageGuides.map((guide) => {
              const ctaText =
                GUIDE_CTA_LABELS[guide.slug] || `Read ${guide.category} Guide →`;
              return (
                <a
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'guide', slug: guide.slug });
                  }}
                  className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-700">
                      <span className="text-emerald-800 font-semibold">{guide.category}</span> ·{' '}
                      <span>{guide.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                      {guide.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800">
                    {ctaText}
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SeoHeadManager route={route} />
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onTriggerSearch={handleTriggerSearch}
      />
      <main className="flex-1">{renderMainContent()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
