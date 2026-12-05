import fs from 'node:fs';
import path from 'node:path';
import { TOOLS_CATALOG, CATEGORY_META } from '../src/data/toolsCatalog';
import { GUIDES_CATALOG } from '../src/data/guidesData';
import { CategorySlug } from '../src/types/sellerkit';
import { getRouteSeoMeta } from '../src/components/SeoHeadManager';

interface RoutePrerenderSpec {
  routePath: string;
  title: string;
  description: string;
  canonicalUrl: string;
  h1: string;
  eyebrow: string;
  bodyParagraphs: string[];
  linksHeading: string;
  links: { href: string; label: string }[];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteSpecs(): RoutePrerenderSpec[] {
  const specs: RoutePrerenderSpec[] = [];

  const topToolLinks = TOOLS_CATALOG.slice(0, 12).map((t) => ({
    href: `/tools/${t.slug}`,
    label: t.name,
  }));

  // 1. /tools
  {
    const meta = getRouteSeoMeta({ view: 'tools' });
    specs.push({
      routePath: '/tools',
      ...meta,
      eyebrow: 'Complete Directory · 30 Client-Side Utilities',
      h1: 'All 30 E-Commerce Seller Tools & Calculators',
      bodyParagraphs: [
        'Explore the complete SellersKit directory of 30 browser-native e-commerce calculators, thermal shipping label formatters, barcode generators, and catalog CSV builders designed for Amazon FBA, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce operators.',
        'Every tool in our directory executes 100% locally inside your web browser with zero server uploads and zero account walls. Select any profit calculator, 4×6 label cropper, 30-up FNSKU barcode sheet maker, or inventory EOQ model below to launch the interactive workspace immediately.',
      ],
      linksHeading: 'All 30 E-Commerce Seller Tools',
      links: TOOLS_CATALOG.map((t) => ({
        href: `/tools/${t.slug}`,
        label: `${t.name} (${t.category})`,
      })),
    });
  }

  // 2. /categories & /categories/:slug
  {
    const meta = getRouteSeoMeta({ view: 'categories' });
    specs.push({
      routePath: '/categories',
      ...meta,
      eyebrow: 'SellersKit Workflow Hubs',
      h1: 'E-Commerce Seller Tool Categories',
      bodyParagraphs: [
        'SellersKit organizes 30 client-side e-commerce utilities into four dedicated operational hubs: Profit & Pricing (13 calculators), Shipping & Labels (7 fulfillment tools), Catalog & CSV (6 inventory and data tools), and Listing & SEO (4 marketplace compliance utilities).',
        'Each category hub provides instant access to browser-based calculators and PDF/CSV generators tailored to daily merchant workflows across Amazon, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce without uploading sensitive business files.',
      ],
      linksHeading: 'Explore Category Hubs & Popular Tools',
      links: [
        { href: '/categories/profit-pricing', label: 'Profit & Pricing Tools (13)' },
        { href: '/categories/shipping-labels', label: 'Shipping & Labels Tools (7)' },
        { href: '/categories/catalog-csv', label: 'Catalog & CSV Tools (6)' },
        { href: '/categories/listing-seo', label: 'Listing & SEO Tools (4)' },
        ...topToolLinks,
      ],
    });
  }

  for (const [catSlugKey, catMeta] of Object.entries(CATEGORY_META)) {
    const catSlug = catSlugKey as CategorySlug;
    const catTools = TOOLS_CATALOG.filter((t) => t.categorySlug === catSlug);
    const meta = getRouteSeoMeta({ view: 'categories', categorySlug: catSlug });
    specs.push({
      routePath: `/categories/${catSlug}`,
      ...meta,
      eyebrow: `SellersKit Category Hub · ${catTools.length} Client-Side Tools`,
      h1: `${catMeta.name} Tools`,
      bodyParagraphs: [
        catMeta.description,
        `All ${catTools.length} utilities in the ${catMeta.name} hub run 100% client-side in your browser for Amazon FBA, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce sellers. Your financial figures, shipping labels, and CSV catalogs stay on your device with zero server uploads.`,
      ],
      linksHeading: `${catMeta.name} Tools in This Hub`,
      links: [
        ...catTools.map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
        { href: '/tools', label: 'Browse All 30 Seller Tools' },
        { href: '/guides', label: 'Read Seller Reference Guides' },
      ],
    });
  }

  // 3. /guides & /guides/:slug
  {
    const meta = getRouteSeoMeta({ view: 'guides' });
    specs.push({
      routePath: '/guides',
      ...meta,
      eyebrow: 'E-Commerce Operations & Unit Economics Reference',
      h1: 'Practical Guides & Seller Tutorials',
      bodyParagraphs: [
        'Read answer-first technical reference guides written for e-commerce operators, financial analysts, and fulfillment managers. Each guide includes exact algebraic formulas, carrier volumetric divisor comparison tables, and worked unit-economics examples.',
        'Use these reference guides alongside our 30 client-side calculators to audit your contribution margin, Break-Even ROAS, dimensional weight billing tiers, safety stock reorder points, and 2026 marketplace referral fee schedules.',
      ],
      linksHeading: 'Featured Seller Reference Guides & Related Calculators',
      links: [
        ...GUIDES_CATALOG.map((g) => ({ href: `/guides/${g.slug}`, label: g.title })),
        ...topToolLinks.slice(0, 8),
      ],
    });
  }

  for (const guide of GUIDES_CATALOG) {
    const meta = getRouteSeoMeta({ view: 'guide', slug: guide.slug });
    specs.push({
      routePath: `/guides/${guide.slug}`,
      ...meta,
      eyebrow: `${guide.category} · ${guide.readTime} · Last Updated: Dec 4, 2026`,
      h1: guide.title,
      bodyParagraphs: [
        guide.subtitle,
        guide.quickSummary,
        ...guide.sections.map((s) => `${s.heading}: ${s.body}`),
      ],
      linksHeading: 'Interactive Calculators for This Guide',
      links: [
        ...guide.relatedToolSlugs.map((slug) => {
          const found = TOOLS_CATALOG.find((t) => t.slug === slug);
          return {
            href: `/tools/${slug}`,
            label: found ? found.name : slug,
          };
        }),
        { href: '/guides', label: 'All Seller Reference Guides' },
        { href: '/tools', label: 'All 30 E-Commerce Seller Tools' },
      ],
    });
  }

  // 4. All 30 /tools/:slug routes
  for (const tool of TOOLS_CATALOG) {
    const meta = getRouteSeoMeta({ view: 'tool', slug: tool.slug });
    const relatedLinks = tool.relatedSlugs.map((slug) => {
      const found = TOOLS_CATALOG.find((t) => t.slug === slug);
      return {
        href: `/tools/${slug}`,
        label: found ? found.name : slug,
      };
    });

    specs.push({
      routePath: `/tools/${tool.slug}`,
      ...meta,
      eyebrow: `${tool.category} · 100% Client-Side Execution`,
      h1: tool.name,
      bodyParagraphs: [
        tool.shortDescription,
        tool.quickAnswer,
        `Core Formula: ${tool.formulaAndExample.formula}. Worked Example: ${tool.formulaAndExample.workedExample}`,
      ],
      linksHeading: 'Related Client-Side Seller Tools',
      links: [
        ...relatedLinks,
        { href: `/categories/${tool.categorySlug}`, label: `More ${tool.category} Tools` },
        { href: '/tools', label: 'All 30 Seller Tools Directory' },
        { href: '/guides', label: 'Seller Formula Reference Guides' },
      ],
    });
  }

  // 5. Trust & Legal Pages (/about, /contact, /privacy-policy, /terms, /disclaimer)
  {
    const meta = getRouteSeoMeta({ view: 'about' });
    specs.push({
      routePath: '/about',
      ...meta,
      eyebrow: 'About SellersKit · Platform Ownership & Privacy Architecture',
      h1: 'Built for E-Commerce Sellers Who Value Speed, Precision & Data Privacy',
      bodyParagraphs: [
        'SellersKit (sellerskit.online) is an independent, browser-native suite of 30 client-side tools designed, engineered, and maintained by Abdullah Tunio for marketplace operators, brand founders, and fulfillment teams selling across Amazon FBA, Shopify, Etsy, eBay, TikTok Shop, and WooCommerce.',
        'All 30 calculators, 4×6 thermal label PDF croppers, 30-up Code-128 FNSKU barcode sheet generators, image EXIF strippers, and variant CSV builders execute 100% locally in your web browser memory with zero server uploads and visible formula documentation.',
      ],
      linksHeading: 'Explore SellersKit Directories & Policies',
      links: [
        { href: '/tools', label: 'Explore All 30 Seller Tools' },
        { href: '/categories', label: 'Browse Tool Categories' },
        { href: '/guides', label: 'Read Technical Reference Guides' },
        { href: '/contact', label: 'Contact SellersKit Support' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
      ],
    });
  }

  {
    const meta = getRouteSeoMeta({ view: 'contact' });
    specs.push({
      routePath: '/contact',
      ...meta,
      eyebrow: 'Support, Formula Verification & Seller Feedback',
      h1: 'Contact SellersKit',
      bodyParagraphs: [
        'Have a question, marketplace fee schedule update, bug report, or new client-side seller tool request? Reach out directly via our official contact email at contact@sellerskit.online, connect with creator Abdullah Tunio on LinkedIn, or submit your message through our contact form.',
        'Our team reviews all seller inquiries Monday through Friday with an expected response window of 1 to 2 business days (24 to 48 hours).',
      ],
      linksHeading: 'Quick Links & Directories',
      links: [
        { href: '/tools', label: 'Browse All 30 Seller Tools' },
        { href: '/guides', label: 'Read Formula Reference Guides' },
        { href: '/about', label: 'About SellersKit' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
      ],
    });
  }

  {
    const meta = getRouteSeoMeta({ view: 'privacy-policy' });
    specs.push({
      routePath: '/privacy-policy',
      ...meta,
      eyebrow: 'Privacy & Client-Side Data Protection Policy · Last Updated: Dec 4, 2026',
      h1: 'Privacy Policy — 100% Client-Side Processing Guarantee',
      bodyParagraphs: [
        'At SellersKit (sellerskit.online), protecting merchant confidentiality, customer shipping PII, supplier pricing, and financial store metrics is our foundational architecture. All 30 tools execute strictly inside your web browser using local JavaScript, HTML5 Canvas, pdf-lib, jsPDF, JsBarcode, and JSZip.',
        'Your shipping label PDFs, product images, CSV files, and financial numbers are never uploaded to our servers. Temporary file buffers created in your browser are released automatically when you close your tab. For privacy questions, email contact@sellerskit.online.',
      ],
      linksHeading: 'Related Trust & Policy Pages',
      links: [
        { href: '/about', label: 'About SellersKit' },
        { href: '/terms', label: 'Terms of Service' },
        { href: '/disclaimer', label: 'Marketplace Fee & Rate Disclaimer' },
        { href: '/contact', label: 'Contact Support' },
        { href: '/tools', label: 'All 30 Seller Tools' },
      ],
    });
  }

  {
    const meta = getRouteSeoMeta({ view: 'terms' });
    specs.push({
      routePath: '/terms',
      ...meta,
      eyebrow: 'Terms of Use · Last Updated: Dec 4, 2026',
      h1: 'SellersKit Terms of Service',
      bodyParagraphs: [
        'By accessing and using SellersKit (sellerskit.online), you agree to these Terms of Service. SellersKit provides client-side calculation utilities, PDF label formatters, and educational reference guides on an as-is and as-available basis.',
        'You are granted a free, non-exclusive license to use all PDFs, CSVs, ZIP archives, policy texts, and promo codes generated by SellersKit in your commercial e-commerce operations. Sellers are responsible for verifying generated files and unit-economics assumptions against their active marketplace or carrier account.',
      ],
      linksHeading: 'Related Legal & Utility Pages',
      links: [
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/disclaimer', label: 'Marketplace Fee & Rate Disclaimer' },
        { href: '/about', label: 'About SellersKit' },
        { href: '/contact', label: 'Contact Support' },
        { href: '/tools', label: 'All 30 Seller Tools' },
      ],
    });
  }

  {
    const meta = getRouteSeoMeta({ view: 'disclaimer' });
    specs.push({
      routePath: '/disclaimer',
      ...meta,
      eyebrow: 'Regulatory & Rate Disclaimer · Last Updated: Dec 4, 2026',
      h1: 'Marketplace Fee, Carrier Rate & Tax Disclaimer',
      bodyParagraphs: [
        'Marketplace referral fee schedules (Amazon, Etsy, eBay, TikTok Shop, Shopify), carrier dimensional weight divisors (UPS, FedEx, USPS, DHL), and foreign exchange rates change periodically and may vary by seller tier, product category, or negotiated contract.',
        'All preset values in SellersKit (sellerskit.online) are provided as convenient starting estimates and can be customized directly in every tool workspace. SellersKit does not provide certified public accounting (CPA), tax, or legal advice, and is an independent utility suite.',
      ],
      linksHeading: 'Explore SellersKit Tools & Policies',
      links: [
        { href: '/tools', label: 'All 30 Seller Tools' },
        { href: '/guides', label: 'Seller Reference Guides' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
        { href: '/contact', label: 'Contact Support' },
      ],
    });
  }

  return specs;
}

function renderRootInnerHtml(spec: RoutePrerenderSpec): string {
  const paragraphsHtml = spec.bodyParagraphs
    .map(
      (p) =>
        `          <p class="text-base text-slate-700 max-w-3xl leading-relaxed">${escapeHtml(p)}</p>`
    )
    .join('\n');

  const linksHtml = spec.links
    .map(
      (l) =>
        `            <li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`
    )
    .join('\n');

  return `
      <header class="border-b border-slate-200 bg-white">
        <nav aria-label="Primary Navigation" class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" class="font-bold text-slate-900">SellersKit</a>
          <div class="flex items-center gap-4 text-sm text-slate-700">
            <a href="/tools">Tools Directory</a>
            <a href="/categories">Categories</a>
            <a href="/guides">Guides</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 py-10 space-y-8">
        <section class="space-y-4">
          <p class="text-xs font-semibold uppercase tracking-wider text-emerald-800">${escapeHtml(spec.eyebrow)}</p>
          <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">${escapeHtml(spec.h1)}</h1>
${paragraphsHtml}
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-bold text-slate-900">${escapeHtml(spec.linksHeading)}</h2>
          <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
${linksHtml}
          </ul>
        </section>
      </main>
      <footer class="border-t border-slate-200 bg-white py-6 px-4 text-xs text-slate-700">
        <div class="max-w-6xl mx-auto flex flex-wrap gap-4 justify-between">
          <span>© 2026 SellersKit. All rights reserved.</span>
          <div class="flex flex-wrap gap-4">
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/disclaimer">Disclaimer</a>
          </div>
        </div>
      </footer>
    `;
}

function prerenderAllRoutes() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const baseHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error(`dist/index.html not found at ${baseHtmlPath}. Run "vite build" first.`);
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const specs = buildRouteSpecs();

  // Audit homepage title & description length as well
  const homeMeta = getRouteSeoMeta({ view: 'home' });
  if (homeMeta.title.length < 50 || homeMeta.title.length > 60) {
    throw new Error(`Homepage title length out of bounds (50-60): ${homeMeta.title.length} (${homeMeta.title})`);
  }
  if (homeMeta.description.length < 120 || homeMeta.description.length > 155) {
    throw new Error(`Homepage description length out of bounds (120-155): ${homeMeta.description.length}`);
  }

  for (const spec of specs) {
    if (spec.title.length < 50 || spec.title.length > 60) {
      throw new Error(
        `Route ${spec.routePath} title length ${spec.title.length} outside 50-60 range: "${spec.title}"`
      );
    }
    if (spec.description.length < 120 || spec.description.length > 155) {
      throw new Error(
        `Route ${spec.routePath} description length ${spec.description.length} outside 120-155 range: "${spec.description}"`
      );
    }

    const safeTitle = escapeHtml(spec.title);
    const safeDesc = escapeHtml(spec.description);

    let routeHtml = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<link\s+rel="canonical"\s+id="canonical-link"\s+href="[^"]*"\s*\/>/,
        `<link rel="canonical" id="canonical-link" href="${spec.canonicalUrl}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+id="og-url"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:url" id="og-url" content="${spec.canonicalUrl}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+id="og-title"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:title" id="og-title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+id="og-description"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:description" id="og-description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+id="twitter-title"\s+content="[^"]*"\s*\/>/,
        `<meta name="twitter:title" id="twitter-title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+id="twitter-description"\s+content="[^"]*"\s*\/>/,
        `<meta name="twitter:description" id="twitter-description" content="${safeDesc}" />`
      );

    routeHtml = routeHtml.replace(
      /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/,
      `<div id="root">${renderRootInnerHtml(spec)}</div>\n    <script type="module"`
    );

    const relativeRouteDir = spec.routePath.replace(/^\//, '');
    const outDir = path.join(distDir, relativeRouteDir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), routeHtml, 'utf8');
  }

  console.log(
    `Prerendered ${specs.length} inner routes into dist/<route>/index.html (all 47 titles verified 50-60 chars, all descriptions 120-155 chars).`
  );
}

prerenderAllRoutes();
