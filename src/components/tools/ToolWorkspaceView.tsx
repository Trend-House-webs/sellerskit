import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, BookOpen, HelpCircle, Calculator } from 'lucide-react';
import { ToolDefinition, AppRoute } from '../../types/sellerkit';
import { getToolBySlug } from '../../data/toolsCatalog';
import { ToolIcon } from '../ToolIcon';

// Import all 30 tool components
import {
  MarketplaceProfitTool,
  BundlePackPricingTool,
  ReturnRefundLossTool,
  BreakEvenRoasTool,
  WholesaleTieredDiscountTool,
  CartAbandonmentRecoveryTool,
  CodRemittanceLossTool,
  MultiCurrencyPsychologicalRounderTool,
  MarketplaceFeeComparisonTool,
  SaleDiscountStrikethroughTool,
  CustomerLtvRepeatTool,
  DropshippingPodMarginTool,
  MonthlyStorePnlBuilderTool,
} from './ProfitPricingTools';

import {
  ThermalLabelCropperTool,
  FnskuBarcode30UpTool,
  InvoicePackingSlipTool,
  Avery5160AddressLabelTool,
  ShippingBoxDimTool,
  PalletCartonFitTool,
  OrderTrackingLinkTool,
} from './ShippingLabelsTools';

import {
  VariantCsvGeneratorTool,
  BulkImageRenamerExifStripperTool,
  SafetyStockReorderPointTool,
  EoqCalculatorTool,
  SkuBarcodePrefixTool,
  PromoCouponBulkTool,
} from './CatalogCsvTools';

import {
  ListingTitleBulletCheckerTool,
  SeoMetaPixelCharCheckerTool,
  BannedWordsCheckerTool,
  RefundExchangePolicyTool,
} from './ListingSeoTools';

const WORKSPACE_MAP: Record<string, React.ComponentType> = {
  'thermal-label-cropper': ThermalLabelCropperTool,
  'marketplace-profit-calculator': MarketplaceProfitTool,
  'variant-csv-generator': VariantCsvGeneratorTool,
  'fnsku-barcode-30-up-sheet': FnskuBarcode30UpTool,
  'bundle-pack-pricing-calculator': BundlePackPricingTool,
  'listing-title-bullet-checker': ListingTitleBulletCheckerTool,
  'bulk-image-renamer-exif-stripper': BulkImageRenamerExifStripperTool,
  'return-refund-loss-calculator': ReturnRefundLossTool,
  'break-even-roas-calculator': BreakEvenRoasTool,
  'invoice-packing-slip-generator': InvoicePackingSlipTool,
  'avery-5160-address-label-sheet': Avery5160AddressLabelTool,
  'wholesale-tiered-discount-calculator': WholesaleTieredDiscountTool,
  'cart-abandonment-recovery-estimator': CartAbandonmentRecoveryTool,
  'cod-remittance-loss-calculator': CodRemittanceLossTool,
  'multi-currency-psychological-rounder': MultiCurrencyPsychologicalRounderTool,
  'marketplace-fee-comparison': MarketplaceFeeComparisonTool,
  'safety-stock-reorder-point': SafetyStockReorderPointTool,
  'eoq-calculator': EoqCalculatorTool,
  'sku-barcode-prefix-generator': SkuBarcodePrefixTool,
  'seo-meta-pixel-char-checker': SeoMetaPixelCharCheckerTool,
  'banned-words-checker': BannedWordsCheckerTool,
  'shipping-box-dim-calculator': ShippingBoxDimTool,
  'pallet-carton-fit-estimator': PalletCartonFitTool,
  'sale-discount-strikethrough-calculator': SaleDiscountStrikethroughTool,
  'customer-ltv-repeat-calculator': CustomerLtvRepeatTool,
  'order-tracking-link-generator': OrderTrackingLinkTool,
  'refund-exchange-policy-generator': RefundExchangePolicyTool,
  'dropshipping-pod-margin-calculator': DropshippingPodMarginTool,
  'promo-coupon-bulk-generator': PromoCouponBulkTool,
  'monthly-store-pnl-builder': MonthlyStorePnlBuilderTool,
};

export function ToolWorkspaceView({
  tool,
  onNavigate,
}: {
  tool: ToolDefinition;
  onNavigate: (route: AppRoute) => void;
}) {
  const WorkspaceComponent = WORKSPACE_MAP[tool.slug] || MarketplaceProfitTool;

  // Build valid FAQPage JSON-LD schema for AEO/GEO & Google Rich Results
  const faqSchemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  });

  useEffect(() => {
    document.title = `${tool.name} — Free Client-Side Calculator | SellerKit`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', tool.shortDescription);
    }
    let headScript = document.getElementById('sellerkit-faq-jsonld') as HTMLScriptElement | null;
    if (!headScript) {
      headScript = document.createElement('script');
      headScript.id = 'sellerkit-faq-jsonld';
      headScript.type = 'application/ld+json';
      document.head.appendChild(headScript);
    }
    headScript.textContent = faqSchemaJson;
    return () => {
      if (headScript) headScript.textContent = '';
    };
  }, [tool, faqSchemaJson]);

  const relatedTools = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Render valid FAQPage JSON-LD schema directly in DOM as well */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />

      {/* Breadcrumbs + Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="hover:text-slate-900 font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Tools
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'categories', categorySlug: tool.categorySlug })
              }
              className="hover:text-slate-900 font-medium cursor-pointer"
            >
              {tool.category}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-medium">Tool #{tool.number}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Client-Side • Zero Server Uploads</span>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {tool.name}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              {tool.shortDescription}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Supported Workflows:</span>
              {tool.platforms.map((p, i) => (
                <React.Fragment key={p}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span className="font-medium text-slate-700">{p}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Two-Column Tool Workspace */}
      <section aria-label={`${tool.name} interactive workspace`}>
        <WorkspaceComponent />
      </section>

      {/* Structured SEO / AEO / GEO Reference Block */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        {/* 1. Quick Answer / Definition */}
        <div className="border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold text-emerald-700 mb-1.5">
            01. Quick Answer & Seller Definition
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            What does the {tool.name} do?
          </h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            {tool.quickAnswer}
          </p>
        </div>

        {/* 2. How to Use & 3. Formula / Worked Example in 2-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-b border-slate-200 pb-8">
          <div>
            <div className="text-xs font-semibold text-emerald-700 mb-1.5">
              02. Step-by-Step Workflow
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">
              How to Use This Tool
            </h3>
            <ol className="space-y-3 text-sm text-slate-700">
              {tool.howToUse.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono font-bold text-xs text-emerald-700 mt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-emerald-700 mb-1.5">
              03. Exact Formula & Worked Example
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Underlying Calculation Logic
            </h3>
            <div className="p-3.5 bg-slate-900 text-emerald-400 rounded-lg font-mono text-xs leading-relaxed overflow-x-auto">
              {tool.formulaAndExample.formula}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {tool.formulaAndExample.explanation}
            </p>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 leading-relaxed">
              <strong className="text-slate-900">Worked Example: </strong>
              {tool.formulaAndExample.workedExample}
            </div>
          </div>
        </div>

        {/* 4. FAQs (Matches Injected FAQPage JSON-LD) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-semibold text-emerald-700 mb-1">
                04. Seller FAQ & Schema.org Structured Data
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Frequently Asked Questions
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              FAQPage JSON-LD Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tool.faqs.map((faq, idx) => (
              <div key={idx} className="pb-4 border-b border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-1.5">
                  {faq.question}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Tools Internal Linking Strip */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Related E-Commerce Seller Tools
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'tools' })}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
          >
            View All 30 Tools <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((rel) => (
            <button
              key={rel.slug}
              type="button"
              onClick={() => onNavigate({ view: 'tool', slug: rel.slug })}
              className="text-left bg-white border border-slate-200 hover:border-emerald-500/60 rounded-xl p-4 transition-colors flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span>{rel.category}</span>
                  <span className="font-mono">#{rel.number}</span>
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {rel.name}
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {rel.shortDescription}
                </p>
              </div>
              <div className="mt-3 text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Launch Tool <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
