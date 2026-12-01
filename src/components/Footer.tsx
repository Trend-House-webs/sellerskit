import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../types/sellerkit';

export function Footer({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-200">
          {/* Column 1: SellersKit Brand Summary + 3 Pill Tags */}
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'home' });
              }}
              className="inline-flex items-center gap-2.5 text-base font-bold text-slate-900"
            >
              <img
                src="/logo.svg"
                alt="SellersKit Logo"
                width={24}
                height={24}
                className="w-6 h-6 rounded-md shrink-0"
              />
              <span>SellersKit</span>
            </a>
            <p className="text-xs text-slate-700 leading-relaxed">
              Built with client-side browser technology so your files, labels, and financial
              calculations are processed locally without server uploads.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-md">
                Client-Side Processing
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-md">
                Instant Execution
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-md">
                No Accounts Required
              </span>
            </div>
          </div>

          {/* Column 2: Tools Catalog */}
          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Tools Catalog</div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>
                <a
                  href="/tools"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'tools' });
                  }}
                  className="hover:text-slate-950 font-medium"
                >
                  All Tools Directory (30)
                </a>
              </li>
              <li>
                <a
                  href="/categories/profit-pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'profit-pricing' });
                  }}
                  className="hover:text-slate-950"
                >
                  Profit &amp; Pricing (13)
                </a>
              </li>
              <li>
                <a
                  href="/categories/shipping-labels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'shipping-labels' });
                  }}
                  className="hover:text-slate-950"
                >
                  Shipping &amp; Labels (7)
                </a>
              </li>
              <li>
                <a
                  href="/categories/catalog-csv"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'catalog-csv' });
                  }}
                  className="hover:text-slate-950"
                >
                  Catalog &amp; CSV (6)
                </a>
              </li>
              <li>
                <a
                  href="/categories/listing-seo"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'listing-seo' });
                  }}
                  className="hover:text-slate-950"
                >
                  Listing &amp; SEO (4)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Seller Guides */}
          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Seller Guides</div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>
                <a
                  href="/guides/break-even-roas-formula"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'break-even-roas-formula' });
                  }}
                  className="hover:text-slate-950"
                >
                  Break-Even ROAS &amp; Max CPC Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/dimensional-weight-dim-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'dimensional-weight-dim-guide' });
                  }}
                  className="hover:text-slate-950"
                >
                  Dimensional Weight Divisors Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/safety-stock-and-eoq-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'safety-stock-and-eoq-guide' });
                  }}
                  className="hover:text-slate-950"
                >
                  Safety Stock &amp; EOQ Formula Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/marketplace-fees-comparison"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'marketplace-fees-comparison' });
                  }}
                  className="hover:text-slate-950"
                >
                  2026 Marketplace Fees Comparison
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="/guides"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guides' });
                  }}
                  className="text-emerald-800 hover:text-emerald-900 font-semibold inline-flex items-center gap-1"
                >
                  All Guides &amp; Tutorials <ArrowRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Information & Legal */}
          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Information &amp; Legal</div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'about' });
                  }}
                  className="hover:text-slate-950"
                >
                  About SellersKit
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'contact' });
                  }}
                  className="hover:text-slate-950"
                >
                  Contact &amp; Feedback
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'privacy-policy' });
                  }}
                  className="hover:text-slate-950"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'terms' });
                  }}
                  className="hover:text-slate-950"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'disclaimer' });
                  }}
                  className="hover:text-slate-950"
                >
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700">
          <div>© {new Date().getFullYear()} SellersKit (sellerskit.vercel.app). All rights reserved.</div>
          <div>Built for Amazon, Shopify, Etsy, eBay, TikTok Shop &amp; WooCommerce operators.</div>
        </div>
      </div>
    </footer>
  );
}
