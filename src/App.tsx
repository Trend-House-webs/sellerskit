import React, { useState, useEffect, useRef, useMemo } from 'react';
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
import { AppRoute, ToolCategory, CategorySlug, ToolDefinition } from './types/sellerkit';
import {
  TOOLS_CATALOG,
  getToolBySlug,
  getToolCtaLabel,
  POPULAR_TOOL_SLUGS,
  HOMEPAGE_PREVIEW_SLUGS,
} from './data/toolsCatalog';
import { GUIDES_CATALOG, getGuideBySlug } from './data/guidesData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToolIcon } from './components/ToolIcon';
import { ToolWorkspaceView } from './components/tools/ToolWorkspaceView';
import { SeoHeadManager, routeToCanonicalPath } from './components/SeoHeadManager';
import {
  ToolsDirectoryPage,
  CategoriesHubPage,
  GuidesHubPage,
  GuideDetailView,
  AboutPage,
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
  ContactPage,
  NotFoundPage,
} from './components/Pages';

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
    if (getToolBySlug(slug)) {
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
    if (getGuideBySlug(slug)) {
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

  // Support `⌘K`, `Ctrl+K`, and `/` keyboard shortcuts to focus search bar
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
      All: TOOLS_CATALOG.length,
      'Profit & Pricing': TOOLS_CATALOG.filter((t) => t.category === 'Profit & Pricing').length,
      'Shipping & Labels': TOOLS_CATALOG.filter((t) => t.category === 'Shipping & Labels').length,
      'Catalog & CSV': TOOLS_CATALOG.filter((t) => t.category === 'Catalog & CSV').length,
      'Listing & SEO': TOOLS_CATALOG.filter((t) => t.category === 'Listing & SEO').length,
    };
  }, []);

  // Curated 8 Popular Tools for Section 3
  const popularTools = useMemo(() => {
    return POPULAR_TOOL_SLUGS.map((slug) => getToolBySlug(slug)).filter(
      (t): t is ToolDefinition => Boolean(t)
    );
  }, []);

  // Full search matching across all 30 tools when user types in Hero Search Bar
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS_CATALOG.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.platforms.some((p) => p.toLowerCase().includes(q)) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Curated 12-card interactive category preview grid for Section 4
  const browsePreviewTools = useMemo(() => {
    if (selectedCategory === 'All') {
      return HOMEPAGE_PREVIEW_SLUGS.map((slug) => getToolBySlug(slug))
        .filter((t): t is ToolDefinition => Boolean(t))
        .slice(0, 12);
    }
    return TOOLS_CATALOG.filter((t) => t.category === selectedCategory).slice(0, 12);
  }, [selectedCategory]);

  // 4 Primary Knowledge Base Guides for Section 6
  const homepageGuides = useMemo(() => {
    return GUIDES_CATALOG.slice(0, 4);
  }, []);

  const renderMainContent = () => {
    if (route.view === 'tool') {
      const tool = getToolBySlug(route.slug);
      if (tool) {
        return <ToolWorkspaceView tool={tool} onNavigate={navigate} />;
      }
      return <NotFoundPage requestedPath={`/tools/${route.slug}`} onNavigate={navigate} />;
    }
    if (route.view === 'tools') {
      return <ToolsDirectoryPage onNavigate={navigate} />;
    }
    if (route.view === 'categories') {
      return <CategoriesHubPage activeCategory={route.categorySlug} onNavigate={navigate} />;
    }
    if (route.view === 'guides') {
      return <GuidesHubPage onNavigate={navigate} />;
    }
    if (route.view === 'guide') {
      const guide = getGuideBySlug(route.slug);
      if (guide) {
        return <GuideDetailView guide={guide} onNavigate={navigate} />;
      }
      return <NotFoundPage requestedPath={`/guides/${route.slug}`} onNavigate={navigate} />;
    }
    if (route.view === 'about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (route.view === 'privacy-policy') {
      return <PrivacyPolicyPage />;
    }
    if (route.view === 'terms') {
      return <TermsPage />;
    }
    if (route.view === 'disclaimer') {
      return <DisclaimerPage />;
    }
    if (route.view === 'contact') {
      return <ContactPage />;
    }
    if (route.view === 'not-found') {
      return <NotFoundPage requestedPath={route.requestedPath} onNavigate={navigate} />;
    }

    // Default: Home View (`/`) — 6 Distinct, Zero-Repetition Content Sections
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* -----------------------------------------------------------------
            SECTION 1: HERO SECTION (FOCUSED & SCANNABLE)
        ----------------------------------------------------------------- */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>30 Free Seller Tools · Client-Side Execution · No Sign-Up</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Free E-Commerce Seller Tools for Everyday Operations
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Fast, privacy-first profit &amp; ROAS calculators, 4×6 thermal label croppers, FNSKU
            barcode sheets, and catalog CSV generators for Amazon, Shopify, Etsy, eBay, TikTok Shop,
            and WooCommerce.
          </p>

          {/* Prominent Search Bar with ⌘K Badge & Search Button */}
          <div className="relative max-w-2xl mx-auto pt-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchResults.length === 1) {
                  navigate({ view: 'tool', slug: searchResults[0].slug });
                } else if (!searchQuery.trim()) {
                  browseSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="relative flex items-center bg-white border-2 border-slate-900 rounded-xl shadow-xs focus-within:ring-2 focus-within:ring-emerald-500 p-1.5"
            >
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                aria-label="Search 30 seller tools"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 30 seller tools..."
                className="w-full px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setSearchQuery('')}
                  className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-block mr-2 px-2 py-0.5 text-xs font-mono font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded">
                  ⌘K
                </kbd>
              )}
              <button
                type="submit"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Instant Live Search Results Panel when user searches from Hero */}
            {searchQuery.trim().length > 0 && (
              <div className="mt-3 bg-white border border-slate-200 rounded-xl p-4 shadow-md text-left space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2">
                  <span>
                    Found <strong className="text-slate-900">{searchResults.length}</strong> matching
                    tools for "{searchQuery}"
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
                {searchResults.length === 0 ? (
                  <div className="py-4 text-center text-xs text-slate-600">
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
                        className="p-3 rounded-lg border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 transition-colors flex items-start justify-between gap-3 group"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                            {tool.name}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{tool.category}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Launch Links (5 Top Tools) */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600">
              <span className="font-semibold text-slate-400">Quick launch:</span>
              <a
                href="/tools/thermal-label-cropper"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'thermal-label-cropper' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                4×6 Label Cropper
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="/tools/marketplace-profit-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'marketplace-profit-calculator' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                Marketplace Profit Calculator
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="/tools/fnsku-barcode-30-up-sheet"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'fnsku-barcode-30-up-sheet' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                FNSKU 30-Up Sheet
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="/tools/variant-csv-generator"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'variant-csv-generator' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                Variant CSV Generator
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="/tools/break-even-roas-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'break-even-roas-calculator' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                Break-Even ROAS
              </a>
            </div>

            {/* 4 Trust Micro-Badges */}
            <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Free to use
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                No sign-up required
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                In-browser processing
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Zero server file uploads
              </span>
            </div>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            SECTION 2: CHOOSE A TOOL CATEGORY (4-CARD CATEGORY HUB GRID)
        ----------------------------------------------------------------- */}
        <section aria-labelledby="heading-categories" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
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
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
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
              className="bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md tabular-nums">
                    13 Tools
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Profit &amp; Pricing
                </h3>
                <p className="text-xs text-slate-600">Fees, ROAS, margins &amp; P&amp;L</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Explore Profit &amp; Pricing <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a
              href="/categories/shipping-labels"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'shipping-labels' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Printer className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md tabular-nums">
                    7 Tools
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Shipping &amp; Labels
                </h3>
                <p className="text-xs text-slate-600">
                  4×6 labels, FNSKU, DIM &amp; packing slips
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Explore Shipping &amp; Labels <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a
              href="/categories/catalog-csv"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'catalog-csv' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md tabular-nums">
                    6 Tools
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Catalog &amp; CSV
                </h3>
                <p className="text-xs text-slate-600">Variants, EXIF ZIP, SKUs &amp; inventory</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Explore Catalog &amp; CSV <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a
              href="/categories/listing-seo"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'listing-seo' });
              }}
              className="bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md tabular-nums">
                    4 Tools
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Listing &amp; SEO
                </h3>
                <p className="text-xs text-slate-600">Char limits, SERP pixels &amp; compliance</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Explore Listing &amp; SEO <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            SECTION 3: TOP UTILITIES — POPULAR TOOLS (CURATED 8-CARD GRID)
        ----------------------------------------------------------------- */}
        <section aria-labelledby="heading-popular-tools" className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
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
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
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
                className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md truncate">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {tool.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* -----------------------------------------------------------------
            SECTION 4: BROWSE TOOLS — EXPLORE BY CATEGORY (CAPPED AT 12 CARDS)
        ----------------------------------------------------------------- */}
        <section
          ref={browseSectionRef}
          aria-labelledby="heading-browse-tools"
          className="space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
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
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/75 rounded-xl"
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
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {cat} ({categoryCounts[cat]})
                </button>
              ))}
            </div>
          </div>

          {/* 12-Tool Curated Interactive Preview Grid */}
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
                  className="text-left bg-white border border-slate-200 hover:border-emerald-500/80 rounded-xl p-5 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-slate-500">{tool.category}</span>
                      <span
                        className={`px-2 py-0.5 text-[11px] font-semibold rounded-md ${
                          isPopular
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isPopular ? 'Popular' : 'Essential'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {tool.name}
                    </h3>

                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      {getToolCtaLabel(tool.slug, tool.name)} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded">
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
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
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
              className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold rounded-lg transition-colors inline-flex items-center justify-center gap-2 shrink-0"
            >
              Explore All 30 Tools in Directory <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            SECTION 5: CORE ARCHITECTURE — WHY SELLERSKIT? (4-CARD TRUST GRID)
        ----------------------------------------------------------------- */}
        <section aria-labelledby="heading-why-sellerskit" className="space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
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
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">100% Free</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All 30 seller utilities are free to use with no subscriptions, paywalls, or usage
                caps.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Lightning Fast</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Instant calculations and file exports running natively in your browser with zero
                queue delays.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">In-Browser Execution</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your cost sheets, PDFs, barcodes, and customer addresses never leave your device.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Zero Sign-Up</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No account creation, email capture, or login walls—open any tool and start
                immediately.
              </p>
            </div>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            SECTION 6: KNOWLEDGE BASE — PRACTICAL GUIDES & SELLER TUTORIALS
        ----------------------------------------------------------------- */}
        <section aria-labelledby="heading-knowledge-base" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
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
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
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
                  className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-5 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      <span className="text-emerald-700 font-semibold">{guide.category}</span> ·{' '}
                      <span>{guide.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {guide.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700">
                    {ctaText}
                  </div>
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
