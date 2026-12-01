import { useEffect } from 'react';
import { AppRoute } from '../types/sellerkit';
import { TOOLS_CATALOG, CATEGORY_META, getToolBySlug } from '../data/toolsCatalog';
import { GUIDES_CATALOG, getGuideBySlug } from '../data/guidesData';

export const PRIMARY_ORIGIN = 'https://sellerskit.vercel.app';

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

export function SeoHeadManager({ route }: { route: AppRoute }) {
  useEffect(() => {
    const path = routeToCanonicalPath(route);
    const canonicalUrl =
      route.view === 'not-found'
        ? `${PRIMARY_ORIGIN}/`
        : `${PRIMARY_ORIGIN}${path === '/' ? '/' : path}`;

    let title =
      'SellersKit — 30 Free E-Commerce Seller Tools & Client-Side Profit Calculators';
    let description =
      '30 fast, 100% client-side e-commerce seller tools for Amazon FBA, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce. Calculate net profit after marketplace & shipping fees, Break-Even ROAS, reorder point & safety stock, DIM weight divisors, 4x6 thermal labels, and bulk variant CSVs.';
    let robotsDirective = 'index, follow, max-image-preview:large, max-snippet:-1';

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${PRIMARY_ORIGIN}/#organization`,
        name: 'SellersKit',
        url: `${PRIMARY_ORIGIN}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${PRIMARY_ORIGIN}/logo.svg`,
          width: 64,
          height: 64,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${PRIMARY_ORIGIN}/#website`,
        url: `${PRIMARY_ORIGIN}/`,
        name: 'SellersKit',
        publisher: { '@id': `${PRIMARY_ORIGIN}/#organization` },
      },
    ];

    if (route.view === 'home') {
      graph.push({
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
      });
    } else if (route.view === 'tools') {
      title = 'All 30 E-Commerce Seller Tools, Profit Calculators & Label Utilities | SellersKit';
      description =
        'Complete directory of 30 client-side e-commerce seller tools: net profit after marketplace & shipping fees, Break-Even ROAS formula calculator, 4x6 thermal label cropper, 30-up FNSKU barcode generator, safety stock, and bulk variant CSV workflows.';
      graph.push(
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
          numberOfItems: TOOLS_CATALOG.length,
          itemListElement: TOOLS_CATALOG.map((t, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: t.name,
            url: `${PRIMARY_ORIGIN}/tools/${t.slug}`,
          })),
        }
      );
    } else if (route.view === 'categories') {
      const catSlug = route.categorySlug || 'profit-pricing';
      const meta = CATEGORY_META[catSlug];
      const catTools = TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug);
      title = `${meta.name} E-Commerce Seller Tools & Calculators (${catTools.length} Utilities) | SellersKit`;
      description = meta.description;
      graph.push(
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
        }
      );
    } else if (route.view === 'tool') {
      const tool = getToolBySlug(route.slug);
      if (tool) {
        title = `${tool.name} — Free Client-Side E-Commerce Tool | SellersKit`;
        description = `${tool.shortDescription} Includes exact formula, worked numeric example, and 100% client-side browser processing with zero server uploads.`;
        graph.push(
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
                name: tool.category,
                item: `${PRIMARY_ORIGIN}/categories/${tool.categorySlug}`,
              },
              { '@type': 'ListItem', position: 4, name: tool.name, item: canonicalUrl },
            ],
          },
          {
            '@type': ['WebApplication', 'SoftwareApplication'],
            name: tool.name,
            url: canonicalUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All (Web Browser)',
            description: tool.quickAnswer,
            isPartOf: { '@id': `${PRIMARY_ORIGIN}/#website` },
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
      title =
        'Practical Guides & Seller Tutorials: Break-Even ROAS, DIM Divisors & Safety Stock | SellersKit';
      description =
        'Answer-first technical reference guides for e-commerce sellers: break-even ROAS formula for sellers, dimensional weight divisor comparison (139 vs 166 vs 5000), reorder point & safety stock calculation, and marketplace fee schedules.';
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRIMARY_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Seller Guides', item: canonicalUrl },
        ],
      });
    } else if (route.view === 'guide') {
      const guide = getGuideBySlug(route.slug);
      if (guide) {
        title = `${guide.title} | SellersKit Reference Guide`;
        description = guide.subtitle;
        graph.push(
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
              { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
            ],
          },
          {
            '@type': 'TechArticle',
            headline: guide.title,
            description: guide.quickSummary,
            url: canonicalUrl,
            author: { '@id': `${PRIMARY_ORIGIN}/#organization` },
            publisher: { '@id': `${PRIMARY_ORIGIN}/#organization` },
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
      }
    } else if (route.view === 'about') {
      title = 'About SellersKit — 100% Client-Side E-Commerce Seller Tools';
      description =
        'Learn how SellersKit executes PDF thermal label cropping, FNSKU barcode generation, EXIF stripping, and e-commerce unit-economics calculations locally in your browser.';
    } else if (route.view === 'privacy-policy') {
      title = 'Privacy Policy — 100% Client-Side Browser Processing & Cookie Disclosures | SellersKit';
      description =
        'SellersKit Privacy Policy: all 30 e-commerce calculators, PDF label croppers, and CSV tools run locally in your browser memory with zero file uploads, plus cookie and ad disclosures.';
    } else if (route.view === 'terms') {
      title = 'Terms of Service | SellersKit';
      description = 'Terms of Service and commercial utility usage terms for SellersKit.';
    } else if (route.view === 'disclaimer') {
      title = 'Marketplace Fee, Carrier DIM Divisor & Calculation Disclaimer | SellersKit';
      description =
        'Estimation and accuracy disclosures for marketplace fee schedules, carrier dimensional weight divisors, and unit-economics calculations on SellersKit.';
    } else if (route.view === 'contact') {
      title = 'Contact & Seller Feedback | SellersKit';
      description =
        'Submit a new e-commerce calculator request, report a marketplace fee update, or contact the SellersKit team.';
    } else if (route.view === 'not-found') {
      title = '404 — Page or Seller Tool Not Found | SellersKit';
      description =
        'The requested page or tool URL could not be found on SellersKit. Return to the 30 client-side e-commerce seller tools directory.';
      robotsDirective = 'noindex, follow';
    }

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
  }, [route]);

  return null;
}
