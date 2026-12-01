import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { AppRoute, ToolCategory, CategorySlug } from './types/sellerkit';
import { TOOLS_CATALOG, getToolBySlug } from './data/toolsCatalog';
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
} from './components/Pages';

function parseLocationToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  const rawPath = hash && hash.startsWith('/') ? hash : window.location.pathname || '/';
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '') return { view: 'home' };
  if (clean === '/tools') return { view: 'tools' };
  if (clean.startsWith('/tools/')) {
    const slug = clean.replace('/tools/', '');
    return { view: 'tool', slug };
  }
  if (clean === '/categories') return { view: 'categories' };
  if (clean.startsWith('/categories/')) {
    const categorySlug = clean.replace('/categories/', '') as CategorySlug;
    return { view: 'categories', categorySlug };
  }
  if (clean === '/guides') return { view: 'guides' };
  if (clean.startsWith('/guides/')) {
    const slug = clean.replace('/guides/', '');
    return { view: 'guide', slug };
  }
  if (clean === '/about') return { view: 'about' };
  if (clean === '/privacy-policy') return { view: 'privacy-policy' };
  if (clean === '/terms') return { view: 'terms' };
  if (clean === '/disclaimer') return { view: 'disclaimer' };
  if (clean === '/contact') return { view: 'contact' };
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseLocationToRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ToolCategory>('All');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextPath = routeToCanonicalPath(nextRoute);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // Support `/` keyboard shortcut to focus search bar on Home view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      const matchesCat = selectedCategory === 'All' || tool.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.platforms.some((p) => p.toLowerCase().includes(q)) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const renderMainContent = () => {
    if (route.view === 'tool') {
      const tool = getToolBySlug(route.slug);
      if (tool) {
        return <ToolWorkspaceView tool={tool} onNavigate={navigate} />;
      }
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
      const guide = getGuideBySlug(route.slug) || GUIDES_CATALOG[0];
      return <GuideDetailView guide={guide} onNavigate={navigate} />;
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

    // Default: Home View (`/`)
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Compact High-Craft Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Client-Side • Zero Server Uploads</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-600">30 Free Utilities</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            E-Commerce Seller Tools. Simplified.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Fast, privacy-first calculators, 4×6 thermal label croppers, FNSKU barcode sheets, and
            variant CSV generators for Amazon, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce.
          </p>

          {/* Search Bar with `/` Shortcut */}
          <div className="relative max-w-2xl mx-auto pt-1">
            <div className="relative flex items-center bg-white border-2 border-slate-900 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-emerald-500">
              <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                aria-label="Search all 30 e-commerce seller tools"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 30 tools (e.g., 4x6 Thermal Cropper, Profit, ROAS, FNSKU, DIM Weight)..."
                className="w-full px-3.5 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setSearchQuery('')}
                  className="p-2 mr-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <span className="hidden sm:inline-block mr-3 px-2 py-0.5 text-xs font-mono text-slate-400 border border-slate-200 rounded">
                  /
                </span>
              )}
            </div>

            {/* Quick-access crawlable links */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="font-medium text-slate-400">Popular tools:</span>
              <a
                href="/tools/thermal-label-cropper"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'thermal-label-cropper' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                4x6 Thermal Label Cropper
              </a>
              <span>·</span>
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
              <span>·</span>
              <a
                href="/tools/fnsku-barcode-30-up-sheet"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'fnsku-barcode-30-up-sheet' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                Amazon FNSKU 30-Up Sheet
              </a>
              <span>·</span>
              <a
                href="/tools/break-even-roas-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'tool', slug: 'break-even-roas-calculator' });
                }}
                className="hover:text-emerald-700 font-medium underline underline-offset-2"
              >
                Break-Even ROAS Calculator
              </a>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs + Live Count */}
        <section aria-label="E-Commerce Seller Tools Catalog" className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div
              role="tablist"
              aria-label="Filter tools by category"
              className="flex flex-wrap items-center justify-center gap-1.5 p-1 bg-slate-200/75 rounded-xl"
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
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {cat} ({categoryCounts[cat]})
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 tabular-nums">
              Showing <strong>{filteredTools.length}</strong> of 30 client-side tools
            </div>
          </div>

          {/* 3-Column Responsive Grid of All 30 Tools (Crawlable Anchor Cards) */}
          {filteredTools.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <div className="text-base font-bold text-slate-900">
                No seller tools matched "{searchQuery}"
              </div>
              <p className="text-xs text-slate-600">
                Try searching by keyword like "ROAS", "Thermal", "Barcode", "CSV", "DIM", or "P&L".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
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
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <ToolIcon name={tool.iconName} className="w-5 h-5" />
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        <span>{tool.category}</span>
                        <span className="mx-1.5">·</span>
                        <span className="font-mono text-slate-400">#{tool.number}</span>
                      </div>
                    </div>

                    <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {tool.name}
                    </h2>

                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 truncate max-w-[175px]">
                      {tool.platforms.slice(0, 2).join(' · ')}
                    </span>
                    <span className="font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 shrink-0">
                      Open {tool.name.split(' ')[0]} Tool <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Answer-First AEO / GEO Definition & Platform Architecture Block */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold text-emerald-700">
              What is SellerKit (SellersKit)? · Answer Engine & Seller Summary
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              100% Client-Side E-Commerce Operations Suite
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>SellerKit</strong> (deployed at <span className="font-mono">sellerskit.vercel.app</span>)
              is a free, browser-native e-commerce utility suite providing 30 tools across four core
              workflows: <strong>Profit & Pricing</strong> (13 calculators),{' '}
              <strong>Shipping & Labels</strong> (7 PDF/label utilities),{' '}
              <strong>Catalog & CSV</strong> (6 inventory & batch generators), and{' '}
              <strong>Listing & SEO</strong> (4 compliance checkers). Unlike cloud tools that
              require uploading customer shipping addresses or private cost spreadsheets, SellerKit
              executes all calculations and file generation locally inside your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <a
              href="/categories/profit-pricing"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'profit-pricing' });
              }}
              className="p-4 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors"
            >
              <h3 className="text-sm font-bold text-slate-900">Profit & Pricing (13)</h3>
              <p className="text-xs text-slate-600 mt-1">
                Marketplace fees, Break-Even ROAS, return loss, COD remittance, and monthly P&L.
              </p>
            </a>
            <a
              href="/categories/shipping-labels"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'shipping-labels' });
              }}
              className="p-4 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors"
            >
              <h3 className="text-sm font-bold text-slate-900">Shipping & Labels (7)</h3>
              <p className="text-xs text-slate-600 mt-1">
                4×6 thermal PDF cropper, 30-up FNSKU barcodes, Avery 5160, DIM weight & pallet Ti×Hi.
              </p>
            </a>
            <a
              href="/categories/catalog-csv"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'catalog-csv' });
              }}
              className="p-4 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors"
            >
              <h3 className="text-sm font-bold text-slate-900">Catalog & CSV (6)</h3>
              <p className="text-xs text-slate-600 mt-1">
                Shopify variant CSVs, bulk image EXIF stripper ZIP, Safety Stock, EOQ & UPC/EANs.
              </p>
            </a>
            <a
              href="/categories/listing-seo"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'categories', categorySlug: 'listing-seo' });
              }}
              className="p-4 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors"
            >
              <h3 className="text-sm font-bold text-slate-900">Listing & SEO (4)</h3>
              <p className="text-xs text-slate-600 mt-1">
                Title & bullet char limits, Google SERP pixel width, banned trigger words & policies.
              </p>
            </a>
          </div>
        </section>

        {/* Answer-First Reference Guides Strip */}
        <section className="pt-4 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-emerald-700">
                Formulas, Divisors & Benchmark Tables
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                E-Commerce Operations & Unit Economics Reference Guides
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
              Explore All Seller Guides <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GUIDES_CATALOG.map((guide) => (
              <a
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'guide', slug: guide.slug });
                }}
                className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-4 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-1.5">
                    <span className="text-emerald-700 font-semibold">{guide.category}</span> ·{' '}
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 leading-snug">
                    {guide.title}
                  </h3>
                </div>
                <div className="mt-3 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                  Read {guide.category} Guide <ArrowRight className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SeoHeadManager route={route} />
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderMainContent()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
