import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { AppRoute, ToolCategory, CategorySlug } from './types/sellerkit';
import { TOOLS_CATALOG, getToolBySlug } from './data/toolsCatalog';
import { GUIDES_CATALOG, getGuideBySlug } from './data/guidesData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToolIcon } from './components/ToolIcon';
import { ToolWorkspaceView } from './components/tools/ToolWorkspaceView';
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
  const path = hash || window.location.pathname || '/';
  const clean = path.split('?')[0].replace(/\/+$/, '') || '/';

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

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'tools':
      return '#/tools';
    case 'tool':
      return `#/tools/${route.slug}`;
    case 'categories':
      return route.categorySlug ? `#/categories/${route.categorySlug}` : '#/categories';
    case 'guides':
      return '#/guides';
    case 'guide':
      return `#/guides/${route.slug}`;
    case 'about':
      return '#/about';
    case 'privacy-policy':
      return '#/privacy-policy';
    case 'terms':
      return '#/terms';
    case 'disclaimer':
      return '#/disclaimer';
    case 'contact':
      return '#/contact';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseLocationToRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ToolCategory>('All');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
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

  // Sync document.title for every route view
  useEffect(() => {
    if (route.view === 'home') {
      document.title = 'SellerKit — 30 Client-Side E-Commerce Seller Tools & Calculators';
    } else if (route.view === 'tools') {
      document.title = 'All 30 E-Commerce Seller Tools Directory | SellerKit';
    } else if (route.view === 'categories') {
      document.title = 'E-Commerce Seller Tool Categories | SellerKit';
    } else if (route.view === 'guides') {
      document.title = 'E-Commerce Seller Formulas & Reference Guides | SellerKit';
    } else if (route.view === 'guide') {
      const g = getGuideBySlug(route.slug);
      document.title = g ? `${g.title} | SellerKit` : 'Seller Guide | SellerKit';
    } else if (route.view === 'about') {
      document.title = 'About SellerKit — 100% Client-Side E-Commerce Tools';
    } else if (route.view === 'privacy-policy') {
      document.title = 'Privacy Policy — Zero Server Upload Guarantee | SellerKit';
    } else if (route.view === 'terms') {
      document.title = 'Terms of Service | SellerKit';
    } else if (route.view === 'disclaimer') {
      document.title = 'Marketplace Fee & Carrier Rate Disclaimer | SellerKit';
    } else if (route.view === 'contact') {
      document.title = 'Contact & Seller Feedback | SellerKit';
    }
  }, [route]);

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

            {/* Quick-access links */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="font-medium text-slate-400">Quick launch:</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'tool', slug: 'thermal-label-cropper' })}
                className="hover:text-emerald-700 font-medium underline underline-offset-2 cursor-pointer"
              >
                4x6 Label Cropper
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'tool', slug: 'marketplace-profit-calculator' })}
                className="hover:text-emerald-700 font-medium underline underline-offset-2 cursor-pointer"
              >
                Profit Calculator
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'tool', slug: 'fnsku-barcode-30-up-sheet' })}
                className="hover:text-emerald-700 font-medium underline underline-offset-2 cursor-pointer"
              >
                FNSKU 30-Up Sheet
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'tool', slug: 'break-even-roas-calculator' })}
                className="hover:text-emerald-700 font-medium underline underline-offset-2 cursor-pointer"
              >
                Break-Even ROAS
              </button>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs + Live Count */}
        <section className="space-y-6">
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

          {/* 3-Column Responsive Grid of All 30 Tools */}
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
                <button
                  key={tool.slug}
                  type="button"
                  onClick={() => navigate({ view: 'tool', slug: tool.slug })}
                  className="text-left bg-white border border-slate-200 hover:border-emerald-500/80 rounded-xl p-5 transition-colors flex flex-col justify-between group cursor-pointer"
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
                    <span className="text-slate-500 truncate max-w-[190px]">
                      {tool.platforms.slice(0, 2).join(' · ')}
                    </span>
                    <span className="font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 shrink-0">
                      Use Tool <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Answer-First Reference Guides Strip */}
        <section className="pt-6 border-t border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-emerald-700">
                Formulas, Divisors & Benchmark Tables
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                E-Commerce Operations & Unit Economics Reference Guides
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'guides' })}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
            >
              View All Guides <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GUIDES_CATALOG.map((guide) => (
              <button
                key={guide.slug}
                type="button"
                onClick={() => navigate({ view: 'guide', slug: guide.slug })}
                className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-4 transition-colors flex flex-col justify-between group cursor-pointer"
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
                  Read Guide <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderMainContent()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
