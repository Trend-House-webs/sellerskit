import { useEffect } from 'react';
import { AppRoute } from '../types/sellerkit';
import { TOOLS_CATALOG, CATEGORY_META, getToolBySlug } from '../data/toolsCatalog';
import { GUIDES_CATALOG, getGuideBySlug } from '../data/guidesData';

const BASE_URL = 'https://sellerskit.vercel.app';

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
  }
}

export function SeoHeadManager({ route }: { route: AppRoute }) {
  useEffect(() => {
    const path = routeToCanonicalPath(route);
    const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path}`;

    let title = 'SellerKit (SellersKit) — 30 Client-Side E-Commerce Seller Tools & Calculators';
    let description =
      '30 fast, 100% client-side e-commerce seller tools for Amazon, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce. Calculate profit margins, Break-Even ROAS, DIM weight, crop 4x6 thermal labels, and generate variant CSVs locally in your browser.';

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'SellerKit',
        alternateName: 'SellersKit',
        url: `${BASE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/logo.svg`,
          width: 64,
          height: 64,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: 'SellerKit',
        alternateName: 'SellersKit',
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ];

    if (route.view === 'home') {
      graph.push({
        '@type': 'WebApplication',
        '@id': `${BASE_URL}/#webapp`,
        name: 'SellerKit E-Commerce Seller Suite',
        url: `${BASE_URL}/`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All (100% Client-Side Browser Execution)',
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    } else if (route.view === 'tools') {
      title = 'All 30 E-Commerce Seller Tools & Calculators Directory | SellerKit';
      description =
        'Browse all 30 free, 100% client-side e-commerce calculators, 4x6 thermal label croppers, 30-up FNSKU barcode generators, and Shopify variant CSV builders.';
      graph.push(
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'All 30 Seller Tools', item: canonicalUrl },
          ],
        },
        {
          '@type': 'ItemList',
          name: 'SellerKit 30 Client-Side E-Commerce Seller Tools',
          numberOfItems: TOOLS_CATALOG.length,
          itemListElement: TOOLS_CATALOG.map((t, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: t.name,
            url: `${BASE_URL}/tools/${t.slug}`,
          })),
        }
      );
    } else if (route.view === 'categories') {
      const catSlug = route.categorySlug || 'profit-pricing';
      const meta = CATEGORY_META[catSlug];
      title = `${meta.name} E-Commerce Seller Tools & Calculators | SellerKit`;
      description = meta.description;
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Categories', item: `${BASE_URL}/categories` },
          { '@type': 'ListItem', position: 3, name: meta.name, item: canonicalUrl },
        ],
      });
    } else if (route.view === 'tool') {
      const tool = getToolBySlug(route.slug);
      if (tool) {
        title = `${tool.name} — Free Client-Side Calculator | SellerKit`;
        description = `${tool.shortDescription} 100% client-side execution with zero server uploads.`;
        graph.push(
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: tool.category,
                item: `${BASE_URL}/categories/${tool.categorySlug}`,
              },
              { '@type': 'ListItem', position: 3, name: tool.name, item: canonicalUrl },
            ],
          },
          {
            '@type': 'SoftwareApplication',
            name: tool.name,
            url: canonicalUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All (Web Browser)',
            description: tool.quickAnswer,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: tool.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          }
        );
      }
    } else if (route.view === 'guides') {
      title = 'E-Commerce Seller Formulas, Carrier Divisors & Marketplace Fee Guides | SellerKit';
      description =
        'Technical reference guides with worked unit-economics formulas and comparison tables for Break-Even ROAS, Dimensional Weight (139 vs 166 vs 5000), Safety Stock, EOQ, and Marketplace Fees.';
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Seller Guides', item: canonicalUrl },
        ],
      });
    } else if (route.view === 'guide') {
      const guide = getGuideBySlug(route.slug) || GUIDES_CATALOG[0];
      title = `${guide.title} | SellerKit`;
      description = guide.subtitle;
      graph.push(
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Seller Guides', item: `${BASE_URL}/guides` },
            { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
          ],
        },
        {
          '@type': 'TechArticle',
          headline: guide.title,
          description: guide.quickSummary,
          url: canonicalUrl,
          author: { '@id': `${BASE_URL}/#organization` },
          publisher: { '@id': `${BASE_URL}/#organization` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: guide.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      );
    } else if (route.view === 'about') {
      title = 'About SellerKit — 100% Client-Side E-Commerce Seller Tools';
      description =
        'Learn how SellerKit executes PDF label cropping, barcode generation, EXIF stripping, and unit-economics math locally in your browser with zero server uploads.';
    } else if (route.view === 'privacy-policy') {
      title = 'Privacy Policy — Zero Server Upload Guarantee | SellerKit';
      description =
        'SellerKit Privacy Policy: all 30 e-commerce calculators, PDF label croppers, and CSV tools run 100% locally in your browser memory.';
    } else if (route.view === 'terms') {
      title = 'Terms of Service | SellerKit';
      description = 'Terms of Service and commercial utility usage notes for SellerKit.';
    } else if (route.view === 'disclaimer') {
      title = 'Marketplace Fee & Carrier Rate Disclaimer | SellerKit';
      description =
        'Accuracy and estimation disclosures for marketplace fee schedules, carrier dimensional weight divisors, and tax calculations.';
    } else if (route.view === 'contact') {
      title = 'Contact & Seller Feedback | SellerKit';
      description =
        'Submit a tool request, report a marketplace fee update, or contact the SellerKit engineering team.';
    }

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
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
  }, [route]);

  return null;
}
