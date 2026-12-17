import { BRAND, CONTACT } from './site';

export interface WebsitePlan {
  id: 'starter' | 'basic' | 'standard' | 'premium' | 'advanced';
  tierNumber: string;
  name: string;
  priceInr: number;
  priceDisplay: string;
  billingNote: string;
  badge?: string;
  summary: string;
  scopeNote: string;
  features: readonly string[];
  highlighted?: boolean;
}

export const WEBSITE_PLANS_CONFIG = {
  sectionTitle: 'Website Development Plans',
  sectionLead:
    'Five progressive website packages built by MaharashtraCoders with clean code, responsive layouts, and configurable deliverables.',
  scopeDisclaimer:
    'Package scope and deliverables are customizable per project brief. Domain registration or custom external integrations can be discussed alongside your selected tier.',
} as const;

export const WEBSITE_PLANS: readonly WebsitePlan[] = [
  {
    id: 'starter',
    tierNumber: '01',
    name: 'Starter',
    priceInr: 999,
    priceDisplay: '₹999',
    billingNote: 'Configurable starter scope',
    summary:
      'Focused single-page digital presence for individuals, students, and new local ventures.',
    scopeNote: 'Single-page layout · Mobile ready',
    features: [
      'Clean single-page responsive website layout',
      'Business overview, services summary & contact section',
      'Direct WhatsApp chat button & click-to-email links',
      'Essential page title, meta description & image ALT setup',
      'Fast-loading static-ready build for mobile screens',
    ],
  },
  {
    id: 'basic',
    tierNumber: '02',
    name: 'Basic',
    priceInr: 1499,
    priceDisplay: '₹1,499',
    billingNote: 'Configurable basic scope',
    summary:
      'Structured multi-section website tailored for local shops, clinics, and service providers.',
    scopeNote: 'Up to 3–4 sections/pages · Brand styling',
    features: [
      'Everything in Starter, expanded up to 3–4 structured pages',
      'Custom brand color palette, typography & favicon setup',
      'Portfolio highlights or external project showcase links',
      'Inquiry form layout with client-side field validation',
      'Pre-filled WhatsApp enquiry routing for quick leads',
    ],
  },
  {
    id: 'standard',
    tierNumber: '03',
    name: 'Standard',
    priceInr: 1999,
    priceDisplay: '₹1,999',
    billingNote: 'Configurable standard scope',
    badge: 'Popular',
    highlighted: true,
    summary:
      'Complete multi-page business website engineered for clean navigation and local search clarity.',
    scopeNote: 'Up to 5–7 pages · Local SEO ready',
    features: [
      'Everything in Basic, expanded up to 5–7 dedicated pages',
      'Per-page unique titles, meta descriptions, Open Graph & Twitter tags',
      'XML sitemap, robots.txt & Google Search Console readiness',
      'Interactive FAQ accordions, smooth reveal transitions & mobile drawer',
      'Local SEO structuring for Maharashtra cities & service areas',
    ],
  },
  {
    id: 'premium',
    tierNumber: '04',
    name: 'Premium',
    priceInr: 2499,
    priceDisplay: '₹2,499',
    billingNote: 'Configurable premium scope',
    summary:
      'High-craft multi-page showcase or product catalog built with structured schema and analytics readiness.',
    scopeNote: 'Custom catalog / blog · JSON-LD schema',
    features: [
      'Everything in Standard with tailored UI sections & motion polish',
      'Product catalog showcase or multi-post blog structure',
      'JSON-LD structured data (Organization, WebSite, Service, Breadcrumb)',
      'WebP/AVIF responsive media support & Core Web Vitals tuning',
      'Google Analytics 4 & custom contact endpoint hooks ready',
    ],
  },
  {
    id: 'advanced',
    tierNumber: '05',
    name: 'Advanced',
    priceInr: 2999,
    priceDisplay: '₹2,999',
    billingNote: 'Configurable advanced scope',
    badge: 'Full Custom',
    summary:
      'Feature-rich web solution combining custom interactive modules, catalog flows, and automation readiness.',
    scopeNote: 'Custom workflows · Priority technical setup',
    features: [
      'Everything in Premium with bespoke interactive components',
      'E-commerce storefront layout or interactive filtering workflows',
      'Practical workflow & AI automation hook integration (configurable)',
      'Pre-rendered HTML routes & clean 301 redirect configuration',
      'Technical handover checklist & environment setup guidance',
    ],
  },
] as const;

export function getWebsitePlanById(id: string | null | undefined): WebsitePlan | undefined {
  if (!id) return undefined;
  return WEBSITE_PLANS.find((plan) => plan.id === id.toLowerCase());
}

export function buildPlanWhatsAppHref(plan: WebsitePlan): string {
  const message = `Hello ${BRAND.name}, I am interested in the ${plan.name} Website Development Plan (${plan.priceDisplay}). Please share next steps and configurable scope details.`;
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;
}
