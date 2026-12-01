export type ToolCategory =
  | 'Profit & Pricing'
  | 'Shipping & Labels'
  | 'Catalog & CSV'
  | 'Listing & SEO';

export type CategorySlug =
  | 'profit-pricing'
  | 'shipping-labels'
  | 'catalog-csv'
  | 'listing-seo';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolFormulaBlock {
  formula: string;
  explanation: string;
  workedExample: string;
}

export interface ToolDefinition {
  number: number;
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  categorySlug: CategorySlug;
  iconName: string;
  platforms: string[];
  tags: string[];
  quickAnswer: string;
  howToUse: string[];
  formulaAndExample: ToolFormulaBlock;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  body: string;
  formula?: string;
  bullets?: string[];
}

export interface GuideDefinition {
  slug: string;
  title: string;
  subtitle: string;
  category: ToolCategory;
  readTime: string;
  quickSummary: string;
  keyFormulas: { label: string; equation: string; note: string }[];
  comparisonTable: GuideTable;
  sections: GuideSection[];
  faqs: ToolFaq[];
  relatedToolSlugs: string[];
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'tools' }
  | { view: 'tool'; slug: string }
  | { view: 'categories'; categorySlug?: CategorySlug }
  | { view: 'guides' }
  | { view: 'guide'; slug: string }
  | { view: 'about' }
  | { view: 'privacy-policy' }
  | { view: 'terms' }
  | { view: 'disclaimer' }
  | { view: 'contact' }
  | { view: 'not-found'; requestedPath: string };
