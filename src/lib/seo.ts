import { ABOUT_CONTENT } from '../data/about';
import { getBlogPostBySlug, BLOG_POSTS } from '../data/blog';
import { WEBSITE_PLANS } from '../data/plans';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { getServiceBySlug, SERVICES } from '../data/services';
import { BRAND, CONTACT, getSiteConfig, HOME_FAQS } from '../data/site';
import { WEDDING_PACKAGE_CONFIG } from '../data/wedding';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  robots: string;
  ogType: 'website' | 'article';
  breadcrumbs: readonly BreadcrumbItem[];
  schemas: readonly Record<string, unknown>[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absoluteUrl(siteUrl: string, routePath: string): string {
  const normalized = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  return normalized === '/' ? `${siteUrl}/` : `${siteUrl}${normalized}`;
}

function resolveSiteAssetUrl(siteUrl: string, assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  try {
    const parsed = new URL(siteUrl);
    const cleanPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
    const basePath = parsed.pathname.replace(/\/+$/, '');
    if (basePath && basePath !== '/' && !cleanPath.startsWith(`${basePath}/`)) {
      return `${parsed.origin}${basePath}${cleanPath}`;
    }
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return `${siteUrl}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
  }
}

const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function buildPersonImageSchema(siteUrl: string): Record<string, unknown> | null {
  const { ownerPhotoBase, ownerPhotoExt } = getSiteConfig();
  if (!ownerPhotoBase) return null;
  const imageUrl = resolveSiteAssetUrl(
    siteUrl,
    `${ownerPhotoBase}.${ownerPhotoExt}`,
  );
  return {
    '@type': 'ImageObject',
    '@id': `${siteUrl}/#nikhil-photo`,
    url: imageUrl,
    contentUrl: imageUrl,
    width: 1500,
    height: 2000,
    caption: `${BRAND.owner} — Founder of ${BRAND.name} (Maharashtra Coders) and ${BRAND.profession} in ${BRAND.location}`,
    representativeOfPage: true,
  };
}

function buildPersonSchema(siteUrl: string): Record<string, unknown> {
  const personImage = buildPersonImageSchema(siteUrl);
  const sameAs = Array.from(
    new Set([
      ...CONTACT.socials.map((item) => item.href),
      'https://www.linkedin.com/in/nikhil-thote-2938633b6/',
      'https://github.com/nikhil22330',
    ]),
  );
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: BRAND.owner,
    alternateName: [
      `${BRAND.owner} ${BRAND.name}`,
      `${BRAND.owner} Maharashtra Coders`,
    ],
    jobTitle: `Founder of ${BRAND.name} & ${BRAND.profession}`,
    description: ABOUT_CONTENT.homeIntro,
    url: `${siteUrl}/about`,
    mainEntityOfPage: `${siteUrl}/about`,
    email: `mailto:${CONTACT.email}`,
    telephone: CONTACT.whatsappDisplay,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: BRAND.college,
    },
    homeLocation: {
      '@type': 'Place',
      name: BRAND.location,
    },
    brand: {
      '@id': `${siteUrl}/#organization`,
    },
    worksFor: {
      '@id': `${siteUrl}/#organization`,
    },
    owns: {
      '@id': `${siteUrl}/#organization`,
    },
    sameAs,
    hasOccupation: [
      {
        '@type': 'Occupation',
        name: 'Frontend Developer',
        skills: BRAND.skillsSummary,
      },
      {
        '@type': 'Occupation',
        name: 'Freelance Website Developer',
        occupationLocation: {
          '@type': 'City',
          name: 'Chhatrapati Sambhajinagar',
        },
      },
    ],
    knowsAbout: [
      'Frontend Development',
      'React',
      'TypeScript',
      'Vite',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Three.js',
      'GSAP',
      'Freelance Web Development',
      'Technical SEO',
      'MaharashtraCoders',
      'Maharashtra Coders',
      ...SERVICES.map((service) => service.title),
    ],
  };

  if (personImage) {
    schema.image = personImage;
  }

  return schema;
}

function buildOrganizationSchema(siteUrl: string): Record<string, unknown> {
  const logoUrl = resolveSiteAssetUrl(siteUrl, BRAND.logoPath);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: BRAND.name,
    alternateName: 'Maharashtra Coders',
    url: `${siteUrl}/`,
    logo: logoUrl,
    image: logoUrl,
    description: BRAND.description,
    priceRange: '₹999 - ₹19,999',
    founder: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: BRAND.owner,
      url: `${siteUrl}/about`,
    },
    creator: {
      '@id': `${siteUrl}/#person`,
    },
    email: `mailto:${CONTACT.email}`,
    telephone: CONTACT.whatsappDisplay,
    areaServed: [
      { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
      { '@type': 'City', name: 'Aurangabad' },
      { '@type': 'State', name: 'Maharashtra' },
    ],
    sameAs: CONTACT.socials.map((item) => item.href),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${BRAND.name} Digital Packages & Wedding Websites`,
      itemListElement: [
        ...WEBSITE_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: `${plan.name} Website Development Plan`,
          description: plan.summary,
          price: String(plan.priceInr),
          priceCurrency: 'INR',
          url: `${siteUrl}/#pricing`,
        })),
        {
          '@type': 'Offer',
          name: WEDDING_PACKAGE_CONFIG.packageTitle,
          description: WEDDING_PACKAGE_CONFIG.summary,
          price: String(WEDDING_PACKAGE_CONFIG.priceInr),
          priceCurrency: 'INR',
          url: absoluteUrl(siteUrl, '/wedding-websites'),
        },
      ],
    },
  };
}

function buildFaqSchema(
  faqs: readonly { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildWebSiteSchema(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: BRAND.name,
    url: `${siteUrl}/`,
    inLanguage: BRAND.language,
    description: BRAND.description,
    creator: {
      '@id': `${siteUrl}/#person`,
    },
    author: {
      '@id': `${siteUrl}/#person`,
    },
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  };
}

function buildBreadcrumbSchema(
  siteUrl: string,
  items: readonly BreadcrumbItem[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  };
}

export function getPageMeta(rawPath: string): PageMeta {
  const path = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  const { siteUrl } = getSiteConfig();

  if (path === '/') {
    return {
      path: '/',
      title: `${BRAND.name} by ${BRAND.owner} | Frontend & Freelance Website Developer in Chhatrapati Sambhajinagar`,
      description:
        'Nikhil Thote, Founder & Creator of MaharashtraCoders (maharashtracoders.in), is a Frontend & React Developer and Freelance Website Developer (Freelancer) in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Website plans ₹1,999–₹19,999 & Wedding Websites from ₹999.',
      robots: INDEX_ROBOTS,
      ogType: 'website',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildPersonSchema(siteUrl),
        buildWebSiteSchema(siteUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${siteUrl}/#webpage`,
          url: `${siteUrl}/`,
          name: `${BRAND.name} by ${BRAND.owner} | Freelance Website Developer in Chhatrapati Sambhajinagar`,
          description: BRAND.description,
          about: { '@id': `${siteUrl}/#person` },
          mainEntity: { '@id': `${siteUrl}/#organization` },
          primaryImageOfPage: { '@id': `${siteUrl}/#nikhil-photo` },
        },
        buildFaqSchema(HOME_FAQS),
      ],
    };
  }

  if (path === '/about') {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'About Me', path: '/about' },
    ];
    return {
      path: '/about',
      title: ABOUT_CONTENT.seoTitle,
      description: ABOUT_CONTENT.seoDescription,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildPersonSchema(siteUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${siteUrl}/about#profilepage`,
          url: `${siteUrl}/about`,
          name: ABOUT_CONTENT.seoTitle,
          description: ABOUT_CONTENT.seoDescription,
          mainEntity: { '@id': `${siteUrl}/#person` },
          primaryImageOfPage: { '@id': `${siteUrl}/#nikhil-photo` },
        },
        buildBreadcrumbSchema(siteUrl, breadcrumbs),
      ],
    };
  }

  if (path === '/contact') {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ];
    return {
      path: '/contact',
      title: `Contact ${BRAND.owner} | Quote on Request | ${BRAND.name}`,
      description: `Contact Nikhil Thote at MaharashtraCoders in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra via WhatsApp (${CONTACT.whatsappDisplay}), Email, or the project inquiry form. Website Development plans start at ₹1,999 and Wedding Websites start at ₹999.`,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildPersonSchema(siteUrl),
        buildBreadcrumbSchema(siteUrl, breadcrumbs),
      ],
    };
  }

  if (path === '/blog') {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ];
    return {
      path: '/blog',
      title: `Blog | Web Design, E-commerce & Local SEO Guides | ${BRAND.name}`,
      description:
        'Practical guides by Nikhil Thote at MaharashtraCoders on business websites, small business web design, e-commerce benefits, local SEO, and online growth in Maharashtra.',
      robots: INDEX_ROBOTS,
      ogType: 'website',
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildWebSiteSchema(siteUrl),
        buildBreadcrumbSchema(siteUrl, breadcrumbs),
      ],
    };
  }

  const service = getServiceBySlug(path);
  if (service) {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: service.title, path: service.slug },
    ];
    const serviceSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.seoDescription,
      url: absoluteUrl(siteUrl, service.slug),
      provider: {
        '@type': 'Person',
        name: BRAND.owner,
        url: `${siteUrl}/`,
      },
      brand: {
        '@type': 'Brand',
        name: BRAND.name,
      },
      areaServed: [
        { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
        { '@type': 'City', name: 'Aurangabad' },
        { '@type': 'State', name: 'Maharashtra' },
      ],
      offers:
        service.id === 'wedding-websites'
          ? {
              '@type': 'Offer',
              price: '999',
              priceCurrency: 'INR',
              description: 'Starting at ₹999 (configurable per event requirements)',
            }
          : {
              '@type': 'Offer',
              description: BRAND.pricing,
            },
    };
    return {
      path: service.slug,
      title: service.seoTitle,
      description: service.seoDescription,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      breadcrumbs,
      schemas: [
        serviceSchema,
        buildFaqSchema(service.faqs),
        buildBreadcrumbSchema(siteUrl, breadcrumbs),
      ],
    };
  }

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: post.href },
      ];
      const articleSchema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.seoDescription,
        inLanguage: BRAND.language,
        mainEntityOfPage: absoluteUrl(siteUrl, post.href),
        author: {
          '@type': 'Person',
          name: BRAND.owner,
          url: `${siteUrl}/about`,
        },
        publisher: {
          '@type': 'Person',
          name: `${BRAND.name} (${BRAND.owner})`,
        },
      };
      return {
        path: post.href,
        title: post.seoTitle,
        description: post.seoDescription,
        robots: INDEX_ROBOTS,
        ogType: 'article',
        breadcrumbs,
        schemas: [
          articleSchema,
          buildBreadcrumbSchema(siteUrl, breadcrumbs),
        ],
      };
    }
  }

  return {
    path,
    title: `Page Not Found | ${BRAND.name}`,
    description: `The requested page could not be found on ${BRAND.name}.`,
    robots: 'noindex, follow',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    schemas: [],
  };
}

export function renderHeadTags(rawPath: string): string {
  const meta = getPageMeta(rawPath);
  const {
    siteUrl,
    isPlaceholderDomain,
    gaMeasurementId,
    googleSiteVerification,
    ownerPhotoBase,
    ownerPhotoExt,
  } = getSiteConfig();
  const canonicalUrl = absoluteUrl(siteUrl, meta.path);
  const portraitUrl = ownerPhotoBase
    ? resolveSiteAssetUrl(siteUrl, `${ownerPhotoBase}.${ownerPhotoExt}`)
    : resolveSiteAssetUrl(siteUrl, BRAND.logoPath);
  const portraitAlt = `${BRAND.owner} — Founder of ${BRAND.name} (Maharashtra Coders) and ${BRAND.profession}`;

  const lines: string[] = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<meta name="author" content="${escapeHtml(BRAND.owner)} (${escapeHtml(BRAND.name)})" />`,
    isPlaceholderDomain
      ? `<!-- Placeholder canonical domain (${escapeHtml(siteUrl)}): configure VITE_SITE_URL before production deployment -->`
      : '',
    meta.robots.startsWith('noindex')
      ? ''
      : `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(BRAND.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(portraitUrl)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(portraitUrl)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1500" />`,
    `<meta property="og:image:height" content="2000" />`,
    `<meta property="og:image:alt" content="${escapeHtml(portraitAlt)}" />`,
    meta.robots.startsWith('noindex')
      ? ''
      : `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(portraitUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(portraitAlt)}" />`,
  ];

  if (googleSiteVerification) {
    lines.push(
      `<meta name="google-site-verification" content="${escapeHtml(googleSiteVerification)}" />`,
    );
  }

  for (const schema of meta.schemas) {
    const safeJson = JSON.stringify(schema).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json">${safeJson}</script>`);
  }

  if (gaMeasurementId) {
    lines.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(gaMeasurementId)}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(gaMeasurementId)}',{send_page_view:false});</script>`,
    );
  }

  return lines.filter(Boolean).join('\n    ');
}

export function syncClientHead(rawPath: string): void {
  if (typeof document === 'undefined') return;
  const meta = getPageMeta(rawPath);
  const { siteUrl, ownerPhotoBase, ownerPhotoExt } = getSiteConfig();
  const canonicalUrl = absoluteUrl(siteUrl, meta.path);
  const portraitUrl = ownerPhotoBase
    ? resolveSiteAssetUrl(siteUrl, `${ownerPhotoBase}.${ownerPhotoExt}`)
    : resolveSiteAssetUrl(siteUrl, BRAND.logoPath);
  const portraitAlt = `${BRAND.owner} — Founder of ${BRAND.name} (Maharashtra Coders) and ${BRAND.profession}`;

  document.title = meta.title;

  const setMeta = (
    selector: string,
    attr: 'name' | 'property',
    key: string,
    content: string,
  ) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[name="robots"]', 'name', 'robots', meta.robots);
  setMeta(
    'meta[name="author"]',
    'name',
    'author',
    `${BRAND.owner} (${BRAND.name})`,
  );
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', BRAND.name);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta(
    'meta[property="og:description"]',
    'property',
    'og:description',
    meta.description,
  );
  setMeta('meta[property="og:image"]', 'property', 'og:image', portraitUrl);
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', portraitAlt);
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description,
  );
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', portraitUrl);
  setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', portraitAlt);

  const canonicalEl = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (meta.robots.startsWith('noindex')) {
    canonicalEl?.remove();
  } else if (canonicalEl) {
    canonicalEl.href = canonicalUrl;
  } else {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = canonicalUrl;
    document.head.appendChild(link);
  }

  if (!meta.robots.startsWith('noindex')) {
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }

  document.head
    .querySelectorAll('script[type="application/ld+json"]')
    .forEach((node) => node.remove());

  for (const schema of meta.schemas) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export const ALL_INDEXABLE_ROUTES: readonly string[] = [
  '/',
  '/about',
  ...SERVICES.map((service) => service.slug),
  '/contact',
  '/blog',
  ...BLOG_POSTS.map((post) => post.href),
];

export function buildLlmsTxt(): string {
  const { siteUrl, isPlaceholderDomain } = getSiteConfig();
  const headerNotice = isPlaceholderDomain
    ? `> Note: Configure VITE_SITE_URL with your production domain before search submission (${siteUrl} is a build placeholder).\n\n`
    : '';

  const serviceLines = SERVICES.map(
    (service) =>
      `- **${service.title}** (${absoluteUrl(siteUrl, service.slug)}): ${service.shortSummary}`,
  ).join('\n');

  const planLines = WEBSITE_PLANS.map(
    (plan) =>
      `- **${plan.name} (${plan.priceDisplay})** — ${plan.scopeNote}: ${plan.summary}`,
  ).join('\n');

  const portfolioLines = PORTFOLIO_DATA.projects
    .map((project) => `- ${project.displayUrl}: ${project.href}`)
    .join('\n');

  const routeLines = ALL_INDEXABLE_ROUTES.map(
    (route) => `- ${absoluteUrl(siteUrl, route)}`,
  ).join('\n');

  return `# ${BRAND.name} (by ${BRAND.owner})

${headerNotice}${BRAND.description}

## Entity & Location
- **Brand Name**: ${BRAND.name} (Maharashtra Coders · ${BRAND.domain})
- **Founder, Creator & Lead Developer**: ${BRAND.owner} (${BRAND.profession})
- **Frontend & Technical Skills**: ${BRAND.skillsSummary}
- **Education**: ${BRAND.education}
- **Portrait Photo**: ${resolveSiteAssetUrl(siteUrl, '/images/nikhil-thote.jpg')}
- **College**: ${BRAND.college}
- **Location**: ${BRAND.shortLocation}, India (${BRAND.location})
- **Completed Projects Reported**: ${PORTFOLIO_DATA.completedCount}

## Website Development Plans (INR)
${planLines}

## Wedding Websites
- **${WEDDING_PACKAGE_CONFIG.packageTitle} (${WEDDING_PACKAGE_CONFIG.priceDisplay})** (${absoluteUrl(siteUrl, '/wedding-websites')}): ${WEDDING_PACKAGE_CONFIG.summary}

## Confirmed Digital Services
${serviceLines}

## Supplied Portfolio Links
${portfolioLines}

## Quick Answers
${HOME_FAQS.map((faq) => `- **${faq.question}** ${faq.answer}`).join('\n')}

## Direct Contact
- **Website**: ${siteUrl}/ (About Nikhil Thote: ${siteUrl}/about)
- **WhatsApp**: ${CONTACT.whatsappDisplay} (${CONTACT.whatsappHref})
- **Email**: ${CONTACT.email}
- **Instagram**: ${CONTACT.socials[0].href}
- **LinkedIn**: ${CONTACT.socials[1].href}
- **GitHub**: ${CONTACT.socials[2].href}

## Indexable Routes
${routeLines}
`;
}
