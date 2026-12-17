import { BRAND, CONTACT } from './site';

export interface WebsitePlan {
  id: 'starter' | 'basic' | 'standard' | 'premium' | 'advanced';
  tierLevel: 1 | 2 | 3 | 4 | 5;
  tierNumber: string;
  name: string;
  priceInr: number;
  priceDisplay: string;
  billingNote: string;
  styleTag: string;
  badge?: string;
  summary: string;
  scopeNote: string;
  features: readonly string[];
  highlighted?: boolean;
}

export const WEBSITE_PLANS_CONFIG = {
  sectionTitle: 'Website Development Plans',
  sectionLead:
    'Five progressive website packages by MaharashtraCoders — from a clean starter build at ₹1,999 to an interactive 3D flagship experience at ₹19,999.',
  scopeDisclaimer:
    'Package scope and deliverables are customizable per project brief. Domain registration or custom external integrations can be discussed alongside your selected tier.',
} as const;

export const WEBSITE_PLANS: readonly WebsitePlan[] = [
  {
    id: 'starter',
    tierLevel: 1,
    tierNumber: '01',
    name: 'Starter',
    priceInr: 1999,
    priceDisplay: '₹1,999',
    billingNote: 'Starting price · Basic scope',
    styleTag: 'Clean Basic Layout',
    summary:
      'Clean, fast single-page website built for individuals, students, and new businesses starting online.',
    scopeNote: 'Single-page · Clean static layout',
    features: [
      'Clean, fast-loading single-page responsive website',
      'Business introduction, key highlights & contact section',
      'Direct WhatsApp chat button & click-to-email links',
      'Essential page title, meta description & image ALT setup',
      'Mobile-ready layout tested cleanly on phone & desktop',
    ],
  },
  {
    id: 'basic',
    tierLevel: 2,
    tierNumber: '02',
    name: 'Basic',
    priceInr: 3999,
    priceDisplay: '₹3,999',
    billingNote: 'Starting price · Animated scope',
    styleTag: 'Subtle Animations',
    summary:
      'Multi-section website with smooth entrance animations and brand polish for growing local businesses.',
    scopeNote: 'Up to 3–4 pages · Smooth animations',
    features: [
      'Everything in Starter, expanded to 3–4 structured pages',
      'Smooth scroll-reveal entrances & interactive hover animations',
      'Custom brand color palette, typography & favicon setup',
      'Portfolio showcase links & validated contact inquiry form',
      'Pre-filled WhatsApp enquiry routing for quick client leads',
    ],
  },
  {
    id: 'standard',
    tierLevel: 3,
    tierNumber: '03',
    name: 'Standard',
    priceInr: 7999,
    priceDisplay: '₹7,999',
    billingNote: 'Starting price · Stylish scope',
    styleTag: 'Stylish + Motion',
    badge: 'Popular',
    highlighted: true,
    summary:
      'Stylish multi-page business website with interactive sliders, motion polish, and local SEO structure.',
    scopeNote: 'Up to 5–7 pages · Stylish UI & SEO',
    features: [
      'Everything in Basic, expanded to 5–7 stylish custom pages',
      'Interactive horizontal sliders, FAQ accordions & mobile drawer',
      'Unique per-page SEO titles, meta descriptions & Open Graph tags',
      'XML sitemap, robots.txt & Google Search Console readiness',
      'Local SEO targeting for Chhatrapati Sambhajinagar & Maharashtra',
    ],
  },
  {
    id: 'premium',
    tierLevel: 4,
    tierNumber: '04',
    name: 'Premium',
    priceInr: 12999,
    priceDisplay: '₹12,999',
    billingNote: 'Starting price · Premium scope',
    styleTag: 'Full Premium + Effects',
    badge: 'Premium UI',
    summary:
      'High-craft brand website with luxury visual effects, spotlight micro-interactions, catalog/blog, and schema.',
    scopeNote: 'Custom catalog / blog · Rich effects',
    features: [
      'Everything in Standard with full premium UI & spotlight effects',
      'Custom product showcase or multi-post technical blog setup',
      'Complete JSON-LD schemas (Organization, WebSite, Service, Breadcrumb)',
      'Responsive WebP/AVIF media & Core Web Vitals performance tuning',
      'Google Analytics 4 events & custom inquiry endpoint hooks',
    ],
  },
  {
    id: 'advanced',
    tierLevel: 5,
    tierNumber: '05',
    name: 'Advanced',
    priceInr: 19999,
    priceDisplay: '₹19,999',
    billingNote: 'Starting price · 3D Flagship scope',
    styleTag: '3D Touch + Ultra Smooth',
    badge: '3D Flagship',
    summary:
      'Flagship interactive website combining real-time 3D visuals, tactile touch animations, and SSR pre-rendering.',
    scopeNote: '3D motion · Touch physics · Full stack ready',
    features: [
      'Everything in Premium with interactive 3D WebGL & scroll choreography',
      '3D Coverflow sliders, touch-reactive depth & smooth 60fps tuning',
      'E-commerce storefront flows or custom interactive filtering modules',
      'Pre-rendered HTML routes, 301 redirects & automation hook readiness',
      'Complete deployment workflow & technical handover documentation',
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
