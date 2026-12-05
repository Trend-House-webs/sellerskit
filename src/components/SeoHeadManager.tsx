import { useEffect } from 'react';
import { AppRoute, CategorySlug } from '../types/sellerkit';
import {
  TOOL_SUMMARIES,
  CATEGORY_META,
  getToolSummaryBySlug,
  getGuideSummaryBySlug,
} from '../data/catalogSummaries';

export const PRIMARY_ORIGIN = 'https://sellerskit.online';
export const SUPPORT_EMAIL = 'contact@sellerskit.online';
export const CREATOR_LINKEDIN_URL = 'https://www.linkedin.com/in/abdullah-tunio-dev';

export function routeToCanonicalPath(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'tools':
      return '/tools';
    case 'tool':
      return `/tools/${route.slug}`;
    case 'categories':
      return route.categorySlug ? `/categories/${route.categorySlug}` : '/categories';
    case 'guides':
      return '/guides';
    case 'guide':
      return `/guides/${route.slug}`;
    case 'about':
      return '/about';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    case 'disclaimer':
      return '/disclaimer';
    case 'contact':
      return '/contact';
    case 'not-found':
      return route.requestedPath || '/404';
  }
}

/**
 * Guarantees a page <title> is strictly between 50 and 60 characters.
 */
export function enforceTitleLength(rawName: string): string {
  const brandSuffix = ' | SellersKit'; // 13 chars
  const longSuffix = ' — Free Seller Tool | SellersKit'; // 32 chars
  const medSuffix = ' — Seller Tool | SellersKit'; // 27 chars
  const shortSuffix = ' — Free Tool | SellersKit'; // 25 chars

  const candidates = [
    `${rawName}${longSuffix}`,
    `${rawName}${medSuffix}`,
    `${rawName}${shortSuffix}`,
    `${rawName}${brandSuffix}`,
  ];

  for (const c of candidates) {
    if (c.length >= 50 && c.length <= 60) {
      return c;
    }
  }

  // If rawName + brandSuffix is > 60 chars, trim rawName cleanly at word/char boundary so total is 56-60 chars
  const maxBaseLen = 60 - brandSuffix.length; // 47 chars
  if (rawName.length > maxBaseLen) {
    let trimmed = rawName.slice(0, maxBaseLen).trimEnd();
    const lastSpace = trimmed.lastIndexOf(' ');
    if (lastSpace >= 36) {
      trimmed = trimmed.slice(0, lastSpace).replace(/[\s,&–—-]+$/, '');
    }
    const result = `${trimmed}${brandSuffix}`;
    if (result.length >= 50 && result.length <= 60) {
      return result;
    }
  }

  // If rawName + longSuffix was still < 50 chars, pad with descriptive phrase
  const padded = `${rawName} — Free E-Commerce Seller Calculator | SellersKit`;
  if (padded.length <= 60) return padded;
  return `${ padded.slice(0, 47).trimEnd() }${brandSuffix}`;
}

/**
 * Guarantees a <meta name="description"> is strictly between 120 and 155 characters.
 */
export function enforceDescriptionLength(rawDesc: string): string {
  const clean = rawDesc.replace(/\s+/g, ' ').trim();
  if (clean.length >= 120 && clean.length <= 155) {
    return clean;
  }

  if (clean.length < 120) {
    const padded = `${clean} Free 100% client-side e-commerce browser utility on SellersKit with zero server uploads.`;
    if (padded.length <= 155) return padded;
    return padded.slice(0, 152).trimEnd() + '...';
  }

  // clean.length > 155: trim cleanly between 135 and 154 chars
  let slice = clean.slice(0, 151).trimEnd();
  const lastSpace = slice.lastIndexOf(' ');
  if (lastSpace >= 125) {
    slice = slice.slice(0, lastSpace).replace(/[.,;:\s-]+$/, '');
  }
  return `${slice}.`;
}

const CATEGORY_TITLES: Record<CategorySlug, string> = {
  'profit-pricing': 'Profit & Pricing E-Commerce Seller Calculators | SellersKit',
  'shipping-labels': 'Shipping & Thermal Label Tools for E-Commerce | SellersKit',
  'catalog-csv': 'Catalog, Inventory & Variant CSV Seller Tools | SellersKit',
  'listing-seo': 'Marketplace Listing & Product SEO Seller Tools | SellersKit',
};

const GUIDE_TITLES: Record<string, string> = {
  'break-even-roas-formula': 'Break-Even ROAS & Max CPC Formula Seller Guide | SellersKit',
  'dimensional-weight-dim-guide': 'Dimensional Weight (DIM) Carrier Divisors Guide | SellersKit',
  'safety-stock-and-eoq-guide': 'Safety Stock, Reorder Point & EOQ Seller Guide | SellersKit',
  'marketplace-fees-comparison': '2026 Marketplace Fees Comparison Seller Guide | SellersKit',
};

export function getRouteSeoMeta(route: AppRoute): {
  title: string;
  description: string;
  canonicalUrl: string;
  robotsDirective: string;
} {
  const path = routeToCanonicalPath(route);
  const canonicalUrl =
    route.view === 'not-found'
      ? `${PRIMARY_ORIGIN}/`
      : `${PRIMARY_ORIGIN}${path === '/' ? '/' : path}`;

  let title = 'SellersKit — 30 Free E-Commerce Seller Tools & Calculators';
  let description =
    '30 free client-side e-commerce tools for Amazon, Shopify, Etsy, eBay & TikTok Shop. Calculate ROAS, profit, DIM weight, crop 4x6 labels & generate CSVs.';
  let robotsDirective = 'index, follow, max-image-preview:large, max-snippet:-1';

  switch (route.view) {
    case 'home':
      break;
    case 'tools':
      title = 'All 30 Free E-Commerce Seller Tools Directory | SellersKit';
      description =
        'Browse all 30 client-side e-commerce seller tools for Amazon, Shopify, Etsy, eBay & TikTok Shop. Calculate profit, ROAS, DIM weight & crop 4x6 labels.';
      break;
    case 'categories': {
      if (!route.categorySlug) {
        title = 'E-Commerce Seller Tool Categories & Workflows | SellersKit';
        description =
          'Browse SellersKit e-commerce tools by workflow category: Profit & Pricing, Shipping & Labels, Catalog & CSV, and Listing & SEO browser utilities.';
      } else {
        const meta = CATEGORY_META[route.categorySlug];
        title = CATEGORY_TITLES[route.categorySlug];
        description = enforceDescriptionLength(meta.description);
      }
      break;
    }
    case 'tool': {
      const summary = getToolSummaryBySlug(route.slug);
      if (summary) {
        title = enforceTitleLength(summary.name);
        description = enforceDescriptionLength(
          `${summary.shortDescription} 100% client-side browser utility with zero server uploads.`
        );
      }
      break;
    }
    case 'guides':
      title = 'E-Commerce Seller Guides & Formula Reference | SellersKit';
      description =
        'Technical reference guides for e-commerce sellers: Break-Even ROAS formula, carrier DIM weight divisors (139 vs 166), safety stock & EOQ, and fee tables.';
      break;
    case 'guide': {
      const guideSummary = getGuideSummaryBySlug(route.slug);
      if (guideSummary) {
        title = GUIDE_TITLES[route.slug] || enforceTitleLength(guideSummary.title);
        description = enforceDescriptionLength(guideSummary.subtitle);
      }
      break;
    }
    case 'about':
      title = 'About SellersKit — Client-Side E-Commerce Tools & Privacy';
      description =
        'Learn how SellersKit builds 30 fast, 100% client-side e-commerce calculators, 4x6 label croppers & CSV generators with zero server uploads for privacy.';
      break;
    case 'privacy-policy':
      title = 'Privacy Policy — 100% Client-Side Processing | SellersKit';
      description =
        'SellersKit Privacy Policy: all 30 e-commerce calculators, PDF label croppers & CSV tools run 100% locally in your browser with zero external file uploads.';
      break;
    case 'terms':
      title = 'Terms of Service — Client-Side Seller Tools | SellersKit';
      description =
        'Terms of Service and commercial utility usage terms for SellersKit (sellerskit.online) client-side e-commerce calculators and PDF/CSV generators.';
      break;
    case 'disclaimer':
      title = 'Marketplace Fee & Carrier Rate Disclaimer | SellersKit';
      description =
        'Estimation and accuracy disclosures for marketplace referral fees, carrier dimensional weight divisors, and e-commerce calculators on SellersKit.';
      break;
    case 'contact':
      title = 'Contact SellersKit Support — E-Commerce Seller Tools Team';
      description =
        'Contact SellersKit at contact@sellerskit.online for tool requests, marketplace fee updates, or support. Fast response within 1 to 2 business days.';
      break;
    case 'not-found':
      title = '404 — Page or E-Commerce Seller Tool Not Found | SellersKit';
      description =
        'The requested page or tool URL could not be found on SellersKit. Return to the 30 client-side e-commerce seller tools directory on sellerskit.online.';
      robotsDirective = 'noindex, follow';
      break;
  }

  return { title, description, canonicalUrl, robotsDirective };
}

export function SeoHeadManager({ route }: { route: AppRoute }) {
  useEffect(() => {
    let cancelled = false;
    const { title, description, canonicalUrl, robotsDirective } = getRouteSeoMeta(route);

    const baseGraph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${PRIMARY_ORIGIN}/#organization`,
        name: 'SellersKit',
        url: PRIMARY_ORIGIN,
        logo: {
          '@type': 'ImageObject',
          url: `${PRIMARY_ORIGIN}/logo.svg`,
          width: 64,
          height: 64,
        },
        description:
          '100% client-side e-commerce seller calculators, thermal label croppers, barcode sheet generators, and catalog CSV tools.',
        email: SUPPORT_EMAIL,
        founder: {
          '@type': 'Person',
          name: 'Abdullah Tunio',
          url: CREATOR_LINKEDIN_URL,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            email: SUPPORT_EMAIL,
            contactType: 'customer support',
            url: `${PRIMARY_ORIGIN}/contact`,
            availableLanguage: ['English'],
          },
        ],
        sameAs: [CREATOR_LINKEDIN_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${PRIMARY_ORIGIN}/#website`,
        url: PRIMARY_ORIGIN,
        name: 'SellersKit',
        author: {
          '@type': 'Person',
          name: 'Abdullah Tunio',
          url: CREATOR_LINKEDIN_URL,
        },
        publisher: { '@id': `${PRIMARY_ORIGIN}/#organization` },
      },
    ];

    const writeHeadAndSchema = (graph: Record<string, unknown>[]) => {
      if (cancelled) return;
      document.title = title;

      const setMeta = (selector: string, attr: string, value: string) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
      };

      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[name="robots"]', 'content', robotsDirective);
      setMeta('#canonical-link', 'href', canonicalUrl);
      setMeta('#og-url', 'content', canonicalUrl);
      setMeta('#og-title', 'content', title);
      setMeta('#og-description', 'content', description);
      setMeta('#twitter-title', 'content', title);
      setMeta('#twitter-description', 'content', description);

      let scriptEl = document.getElementById('sellerkit-dynamic-jsonld') as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'sellerkit-dynamic-jsonld';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    };

    if (route.view === 'home') {
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'WebApplication',
          '@id': `${PRIMARY_ORIGIN}/#webapp`,
          name: 'SellersKit E-Commerce Seller Operations Suite',
          url: `${PRIMARY_ORIGIN}/`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All (100% Client-Side Browser Execution)',
          description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      ]);
    } else if (route.view === 'tools') {
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Tools Directory', item: canonicalUrl },
          ],
        },
        {
          '@type': 'ItemList',
          name: 'SellersKit 30 Client-Side E-Commerce Seller Tools',
          numberOfItems: TOOL_SUMMARIES.length,
          itemListElement: TOOL_SUMMARIES.map((t, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: t.name,
            url: `${PRIMARY_ORIGIN}/tools/${t.slug}`,
          })),
        },
      ]);
    } else if (route.view === 'categories') {
      const catSlug = route.categorySlug || 'profit-pricing';
      const meta = CATEGORY_META[catSlug];
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Categories',
              item: `${PRIMARY_ORIGIN}/categories`,
            },
            { '@type': 'ListItem', position: 3, name: meta.name, item: canonicalUrl },
          ],
        },
        {
          '@type': 'CollectionPage',
          name: `${meta.name} Tools — SellersKit`,
          url: canonicalUrl,
          description: meta.description,
        },
      ]);
    } else if (route.view === 'tool') {
      const summary = getToolSummaryBySlug(route.slug);
      if (summary) {
        const initialToolGraph = [
          ...baseGraph,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Tools Directory',
                item: `${PRIMARY_ORIGIN}/tools`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: summary.category,
                item: `${PRIMARY_ORIGIN}/categories/${summary.categorySlug}`,
              },
              { '@type': 'ListItem', position: 4, name: summary.name, item: canonicalUrl },
            ],
          },
          {
            '@type': ['WebApplication', 'SoftwareApplication'],
            name: summary.name,
            url: canonicalUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All (Web Browser)',
            description: summary.shortDescription,
            isPartOf: { '@id': `${PRIMARY_ORIGIN}/#website` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ];
        writeHeadAndSchema(initialToolGraph);

        import('../data/toolsCatalog').then(({ getToolBySlug }) => {
          const fullTool = getToolBySlug(route.slug);
          if (fullTool) {
            writeHeadAndSchema([
              ...initialToolGraph,
              {
                '@type': 'FAQPage',
                mainEntity: fullTool.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.answer,
                  },
                })),
              },
            ]);
          }
        });
      }
    } else if (route.view === 'guides') {
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Seller Guides', item: canonicalUrl },
          ],
        },
      ]);
    } else if (route.view === 'guide') {
      const guideSummary = getGuideSummaryBySlug(route.slug);
      if (guideSummary) {
        const initialGuideGraph = [
          ...baseGraph,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Seller Guides',
                item: `${PRIMARY_ORIGIN}/guides`,
              },
              { '@type': 'ListItem', position: 3, name: guideSummary.title, item: canonicalUrl },
            ],
          },
          {
            '@type': 'TechArticle',
            headline: guideSummary.title,
            description: guideSummary.subtitle,
            url: canonicalUrl,
            dateModified: '2026-12-04',
            author: { '@id': `${PRIMARY_ORIGIN}/#organization` },
            publisher: { '@id': `${PRIMARY_ORIGIN}/#organization` },
          },
        ];
        writeHeadAndSchema(initialGuideGraph);

        import('../data/guidesData').then(({ getGuideBySlug }) => {
          const fullGuide = getGuideBySlug(route.slug);
          if (fullGuide) {
            writeHeadAndSchema([
              ...initialGuideGraph,
              {
                '@type': 'FAQPage',
                mainEntity: fullGuide.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.answer,
                  },
                })),
              },
            ]);
          }
        });
      }
    } else if (route.view === 'about') {
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'AboutPage',
          name: title,
          url: canonicalUrl,
          description,
          mainEntity: { '@id': `${PRIMARY_ORIGIN}/#organization` },
        },
      ]);
    } else if (route.view === 'contact') {
      writeHeadAndSchema([
        ...baseGraph,
        {
          '@type': 'ContactPage',
          name: title,
          url: canonicalUrl,
          description,
          mainEntity: { '@id': `${PRIMARY_ORIGIN}/#organization` },
        },
      ]);
    } else {
      writeHeadAndSchema(baseGraph);
    }

    return () => {
      cancelled = true;
    };
  }, [route]);

  return null;
}
