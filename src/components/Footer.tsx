import React from 'react';
import { AppRoute } from '../types/sellerkit';

export function Footer({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-200">
          <div className="space-y-2">
            <div className="text-base font-bold text-slate-900">SellerKit</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              30 fast, 100% client-side e-commerce calculators, label generators, and catalog
              utilities for Amazon, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce sellers.
            </p>
            <div className="text-xs text-emerald-700 font-semibold pt-1">
              100% Client-Side • Zero Server Uploads
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Tool Categories</div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <a
                  href="#/tools"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'tools' });
                  }}
                  className="hover:text-slate-900"
                >
                  All 30 Seller Tools
                </a>
              </li>
              <li>
                <a
                  href="#/categories/profit-pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'profit-pricing' });
                  }}
                  className="hover:text-slate-900"
                >
                  Profit & Pricing Calculators (13)
                </a>
              </li>
              <li>
                <a
                  href="#/categories/shipping-labels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'shipping-labels' });
                  }}
                  className="hover:text-slate-900"
                >
                  Shipping & Thermal Labels (7)
                </a>
              </li>
              <li>
                <a
                  href="#/categories/catalog-csv"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'catalog-csv' });
                  }}
                  className="hover:text-slate-900"
                >
                  Catalog, Inventory & CSV (6)
                </a>
              </li>
              <li>
                <a
                  href="#/categories/listing-seo"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'categories', categorySlug: 'listing-seo' });
                  }}
                  className="hover:text-slate-900"
                >
                  Listing Compliance & SEO (4)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Seller Reference Guides</div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <a
                  href="#/guides/break-even-roas-formula"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'break-even-roas-formula' });
                  }}
                  className="hover:text-slate-900"
                >
                  Break-Even ROAS & Max CPC Formula
                </a>
              </li>
              <li>
                <a
                  href="#/guides/dimensional-weight-dim-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'dimensional-weight-dim-guide' });
                  }}
                  className="hover:text-slate-900"
                >
                  Dimensional Weight (139 vs 166 vs 5000)
                </a>
              </li>
              <li>
                <a
                  href="#/guides/safety-stock-and-eoq-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'safety-stock-and-eoq-guide' });
                  }}
                  className="hover:text-slate-900"
                >
                  Safety Stock, ROP & EOQ Formulas
                </a>
              </li>
              <li>
                <a
                  href="#/guides/marketplace-fees-comparison"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'guide', slug: 'marketplace-fees-comparison' });
                  }}
                  className="hover:text-slate-900"
                >
                  2026 Marketplace Fees Comparison
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 mb-3">Company & Policies</div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'about' });
                  }}
                  className="hover:text-slate-900"
                >
                  About SellerKit
                </a>
              </li>
              <li>
                <a
                  href="#/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'privacy-policy' });
                  }}
                  className="hover:text-slate-900"
                >
                  Privacy Policy (Zero Server Upload)
                </a>
              </li>
              <li>
                <a
                  href="#/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'terms' });
                  }}
                  className="hover:text-slate-900"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#/disclaimer"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'disclaimer' });
                  }}
                  className="hover:text-slate-900"
                >
                  Fee & Carrier Rate Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'contact' });
                  }}
                  className="hover:text-slate-900"
                >
                  Contact & Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} SellerKit. All rights reserved.</div>
          <div>Built for Amazon, Shopify, Etsy, eBay, TikTok Shop & WooCommerce operators.</div>
        </div>
      </div>
    </footer>
  );
}
