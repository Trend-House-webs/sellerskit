import React from 'react';
import { Search } from 'lucide-react';
import { AppRoute } from '../types/sellerkit';

export function Navbar({
  currentRoute,
  onNavigate,
  onTriggerSearch,
}: {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onTriggerSearch?: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Crisp SellersKit logo + wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'home' });
          }}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <img
            src="/logo.svg"
            alt="SellersKit — Client-Side E-Commerce Seller Tools Logo"
            width={28}
            height={28}
            className="w-7 h-7 rounded-lg shrink-0"
          />
          <span>SellersKit</span>
        </a>

        {/* Zone 2: Exactly 4 clean navigation links (Tools Directory, Categories, Guides, About) */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-7 text-sm font-medium text-slate-600 overflow-x-auto"
        >
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'tools' });
            }}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
              currentRoute.view === 'tools' || currentRoute.view === 'tool'
                ? 'text-slate-900 font-semibold underline underline-offset-4 decoration-emerald-500'
                : ''
            }`}
          >
            Tools Directory
          </a>
          <a
            href="/categories"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'categories' });
            }}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
              currentRoute.view === 'categories'
                ? 'text-slate-900 font-semibold underline underline-offset-4 decoration-emerald-500'
                : ''
            }`}
          >
            Categories
          </a>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'guides' });
            }}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
              currentRoute.view === 'guides' || currentRoute.view === 'guide'
                ? 'text-slate-900 font-semibold underline underline-offset-4 decoration-emerald-500'
                : ''
            }`}
          >
            Guides
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'about' });
            }}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
              currentRoute.view === 'about'
                ? 'text-slate-900 font-semibold underline underline-offset-4 decoration-emerald-500'
                : ''
            }`}
          >
            About
          </a>
        </nav>

        {/* Zone 3: Compact ⌘K / / search trigger */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              if (onTriggerSearch) {
                onTriggerSearch();
              } else {
                onNavigate({ view: 'tools' });
              }
            }}
            aria-label="Search 30 seller tools"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Search tools...</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-500 bg-white border border-slate-200 rounded">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
