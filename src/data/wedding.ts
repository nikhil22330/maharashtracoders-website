import { BRAND, CONTACT, getSiteConfig } from './site';

export const WEDDING_PACKAGE_CONFIG = {
  packageTitle: 'Wedding Website Package',
  priceInr: 999,
  priceDisplay: '₹999',
  priceNote: 'Starting at ₹999 · Scope configurable per event details',
  summary:
    'A custom, single-link mobile invitation website designed to share ceremony timings, venue map links, photos, and WhatsApp RSVP effortlessly.',
  features: [
    'Custom couple welcome banner & wedding date details',
    'Ceremony schedule for Haldi, Sangeet, Muhurat & Reception',
    'Direct Google Maps link to your wedding venue',
    'Mobile-responsive photo gallery & family invitation text',
    'Shareable WhatsApp invitation link & RSVP enquiry button',
  ],
  demoCard: {
    title: 'Wedding Demo Website',
    badgeWhenReady: 'Live Demo Available',
    badgeWhenUnset: 'Demo URL Configurable',
    descriptionReady:
      'Open the live sample Wedding Website in a new tab to preview mobile responsiveness, layout rhythm, and invitation flow.',
    descriptionUnset:
      'Paste your live wedding demo link inside src/data/wedding.ts (demoUrl) or set VITE_WEDDING_DEMO_URL in .env to enable a direct preview link here.',
    // Paste Nikhil's live Wedding Demo URL below (must start with https:// or http://),
    // e.g. 'https://your-wedding-demo.example', or leave empty ('') and set VITE_WEDDING_DEMO_URL in .env.
    demoUrl: '',
  },
} as const;

export function getWeddingDemoUrl(): string {
  const { weddingDemoUrl } = getSiteConfig();
  if (weddingDemoUrl) {
    return weddingDemoUrl;
  }
  const localUrl = WEDDING_PACKAGE_CONFIG.demoCard.demoUrl.trim();
  return /^https?:\/\//i.test(localUrl) ? localUrl : '';
}

export function buildWeddingEnquiryWhatsAppHref(): string {
  const text = `Hello ${BRAND.name}, I want to create a Wedding Website (starting at ${WEDDING_PACKAGE_CONFIG.priceDisplay}). Please share details and next steps.`;
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
}

export function buildWeddingDemoRequestWhatsAppHref(): string {
  const text = `Hello ${BRAND.name}, please share a live demo link for your ${WEDDING_PACKAGE_CONFIG.priceDisplay} Wedding Website package.`;
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
}
