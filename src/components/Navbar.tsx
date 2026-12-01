import React from 'react';
import { AppRoute } from '../types/sellerkit';

export function Navbar({
  currentRoute,
  onNavigate,
}: {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single brand element */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'home' });
          }}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <span className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-emerald-400 shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </span>
          <span>SellerKit</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-600 overflow-x-auto"
        >
          <a
            href="#/tools"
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
            Tools
          </a>
          <a
            href="#/categories"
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
            href="#/guides"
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
            href="#/about"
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
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'contact' });
            }}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
              currentRoute.view === 'contact'
                ? 'text-slate-900 font-semibold underline underline-offset-4 decoration-emerald-500'
                : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'tools' })}
            className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All 30 Tools
          </button>
        </div>
      </div>
    </header>
  );
}
