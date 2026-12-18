export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'instagram' | 'linkedin' | 'github';
  label: string;
  href: string;
}

export interface RedirectRule {
  from: string;
  to: string;
}

export const PLACEHOLDER_SITE_URL = 'https://your-domain.example';

function readEnv(
  key:
    | 'VITE_SITE_URL'
    | 'VITE_GA_MEASUREMENT_ID'
    | 'VITE_GOOGLE_SITE_VERIFICATION'
    | 'VITE_CONTACT_ENDPOINT'
    | 'VITE_OWNER_PHOTO_BASE'
    | 'VITE_OWNER_PHOTO_EXT'
    | 'VITE_OWNER_PHOTO_FORMATS'
    | 'VITE_WEDDING_DEMO_URL',
): string {
  const staticMap: Record<typeof key, string | undefined> = {
    VITE_SITE_URL: import.meta.env?.VITE_SITE_URL,
    VITE_GA_MEASUREMENT_ID: import.meta.env?.VITE_GA_MEASUREMENT_ID,
    VITE_GOOGLE_SITE_VERIFICATION: import.meta.env?.VITE_GOOGLE_SITE_VERIFICATION,
    VITE_CONTACT_ENDPOINT: import.meta.env?.VITE_CONTACT_ENDPOINT,
    VITE_OWNER_PHOTO_BASE: import.meta.env?.VITE_OWNER_PHOTO_BASE,
    VITE_OWNER_PHOTO_EXT: import.meta.env?.VITE_OWNER_PHOTO_EXT,
    VITE_OWNER_PHOTO_FORMATS: import.meta.env?.VITE_OWNER_PHOTO_FORMATS,
    VITE_WEDDING_DEMO_URL: import.meta.env?.VITE_WEDDING_DEMO_URL,
  };
  const procEnv = (
    globalThis as {
      process?: { env?: Record<string, string | undefined> };
    }
  ).process?.env;
  const raw = procEnv?.[key] || staticMap[key] || '';
  return raw.trim();
}

export function getSiteConfig() {
  const rawSiteUrl = readEnv('VITE_SITE_URL').replace(/\/+$/, '');
  const hasConfiguredSiteUrl =
    rawSiteUrl.length > 0 &&
    /^https?:\/\//i.test(rawSiteUrl) &&
    !rawSiteUrl.includes('localhost') &&
    !rawSiteUrl.includes('127.0.0.1');

  const gaMeasurementId = readEnv('VITE_GA_MEASUREMENT_ID');
  const googleSiteVerification = readEnv('VITE_GOOGLE_SITE_VERIFICATION');
  const contactEndpoint = readEnv('VITE_CONTACT_ENDPOINT');
  const rawOwnerPhotoBase = readEnv('VITE_OWNER_PHOTO_BASE').replace(/\/+$/, '');
  const basePrefix = (import.meta.env?.BASE_URL || '/').replace(/\/+$/, '');
  const ownerPhotoBase = rawOwnerPhotoBase || `${basePrefix}/images/nikhil-thote`;
  const ownerPhotoExt = readEnv('VITE_OWNER_PHOTO_EXT') || 'jpg';
  const rawFormats = readEnv('VITE_OWNER_PHOTO_FORMATS') || ownerPhotoExt;
  const ownerPhotoFormats = rawFormats
    .split(',')
    .map((f) => f.trim().toLowerCase())
    .filter((f): f is 'avif' | 'webp' => f === 'avif' || f === 'webp');
  const rawWeddingDemoUrl = readEnv('VITE_WEDDING_DEMO_URL');
  const weddingDemoUrl = /^https?:\/\//i.test(rawWeddingDemoUrl)
    ? rawWeddingDemoUrl
    : '';

  return {
    siteUrl: hasConfiguredSiteUrl ? rawSiteUrl : PLACEHOLDER_SITE_URL,
    isPlaceholderDomain: !hasConfiguredSiteUrl,
    gaMeasurementId: /^G-[A-Z0-9]+$/i.test(gaMeasurementId)
      ? gaMeasurementId
      : '',
    googleSiteVerification,
    contactEndpoint,
    ownerPhotoBase,
    ownerPhotoExt,
    ownerPhotoFormats,
    weddingDemoUrl,
  };
}

export const BRAND = {
  name: 'MaharashtraCoders',
  domain: 'maharashtracoders.in',
  logoPath: '/images/maharashtracoders-logo.png',
  logoWidth: 1039,
  logoHeight: 836,
  logoAlt: 'MaharashtraCoders by Nikhil Thote logo',
  owner: 'Nikhil Thote',
  profession: 'Frontend & Freelance Website Developer',
  skillsSummary:
    'React, TypeScript, Vite, JavaScript, HTML5, CSS3, Three.js, GSAP, UI/UX & Technical SEO',
  education:
    'Diploma in AI & ML (Ongoing) — Shreeyash College of Engineering & Technology (Polytechnic)',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  shortLocation: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  alternativeLocation: 'Aurangabad, Maharashtra',
  college:
    'Shreeyash College of Engineering & Technology (Polytechnic), Chhatrapati Sambhajinagar',
  completedProjectsCount: 52,
  language: 'en',
  pricing: 'Quote on Request',
  websitePlansSummary: '₹1,999 – ₹19,999',
  description:
    'MaharashtraCoders (Maharashtra Coders, maharashtracoders.in) is founded and built by Nikhil Thote, a Frontend & React Developer and Freelance Website Developer in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India. Services include Website Development plans starting at ₹1,999, custom Wedding Websites starting at ₹999, E-commerce Website Development, SEO Services, Logo Design, Graphic Design, App Development, and AI Automation.',
} as const;

export const CONTACT = {
  name: 'Nikhil Thote',
  whatsappDisplay: '+91 9373189188',
  whatsappHref: 'https://wa.me/919373189188',
  email: 'nikhilthote03@gmail.com',
  emailHref: 'mailto:nikhilthote03@gmail.com',
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/nuvexa.techh?fqnt=cXJzMDN4azB5aTYw',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nikhil-thote-2938633b6/',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/nikhil22330',
    },
  ] satisfies readonly SocialLink[],
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about' },
  { label: 'Plans', href: '/#pricing' },
  { label: 'Wedding Websites', href: '/wedding-websites' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOME_FAQS: readonly FaqEntry[] = [
  {
    question: 'Who is the founder of MaharashtraCoders (Maharashtra Coders)?',
    answer:
      'Nikhil Thote is the Founder, Creator, and Lead Developer of MaharashtraCoders (maharashtracoders.in). He is a Frontend & React Developer, Freelance Website Developer, and AI & ML Diploma student at Shreeyash College of Engineering & Technology (Polytechnic) in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Reach Nikhil directly on WhatsApp (+91 9373189188) or email nikhilthote03@gmail.com.',
  },
  {
    question:
      'Who is Nikhil Thote (Frontend Developer & Freelance Website Developer)?',
    answer:
      'Nikhil Thote is a Frontend & React Developer and Freelancer from Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, working with React, TypeScript, Vite, JavaScript, HTML5, CSS3, Three.js, GSAP, and Technical SEO. Through his studio website MaharashtraCoders (maharashtracoders.in), he builds business websites, e-commerce stores, custom wedding websites, mobile apps, and AI automation.',
  },
  {
    question: 'What website development plans and prices does MaharashtraCoders offer?',
    answer:
      'MaharashtraCoders offers five Website Development packages starting at ₹1,999 (Starter), ₹3,999 (Basic), ₹7,999 (Standard), ₹12,999 (Premium), and ₹19,999 (Advanced), with features and deliverables customizable per project brief.',
  },
  {
    question: 'Does Nikhil Thote build digital Wedding Websites?',
    answer:
      'Yes. MaharashtraCoders builds custom single-link mobile Wedding Websites starting at ₹999, featuring couple welcome details, Haldi/Sangeet/Muhurat/Reception schedules, Google Maps venue directions, photo sections, and WhatsApp RSVP integration.',
  },
  {
    question: 'Which digital services and locations are covered?',
    answer:
      'Nikhil Thote builds Website Development, Wedding Websites, E-commerce Website Development, SEO Services, Logo Design, Graphic Design, App Development, and AI Automation projects for businesses and individuals in Chhatrapati Sambhajinagar, Aurangabad, and across Maharashtra.',
  },
] as const;

export const REDIRECT_RULES: readonly RedirectRule[] = [
  { from: '/home', to: '/' },
  { from: '/about-me', to: '/about' },
  { from: '/services/website-development', to: '/website-development' },
  { from: '/services/ecommerce-development', to: '/ecommerce-development' },
  { from: '/ecommerce-website-development', to: '/ecommerce-development' },
  { from: '/services/seo-services', to: '/seo-services' },
  { from: '/services/logo-design', to: '/logo-design' },
  { from: '/services/graphic-design', to: '/graphic-design' },
  { from: '/services/app-development', to: '/app-development' },
  { from: '/services/ai-automation', to: '/ai-automation' },
  { from: '/services/wedding-websites', to: '/wedding-websites' },
  { from: '/contact-me', to: '/contact' },
  { from: '/articles', to: '/blog' },
];
