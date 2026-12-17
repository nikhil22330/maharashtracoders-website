import { ABOUT_CONTENT } from '../data/about';
import { getBlogPostBySlug, BLOG_POSTS } from '../data/blog';
import { getServiceBySlug, SERVICES } from '../data/services';
import { BRAND, CONTACT, getSiteConfig } from '../data/site';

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

function buildPersonSchema(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: BRAND.owner,
    jobTitle: BRAND.profession,
    url: `${siteUrl}/`,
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
    sameAs: CONTACT.socials.map((item) => item.href),
    knowsAbout: SERVICES.map((service) => service.title),
  };
}

function buildOrganizationSchema(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: BRAND.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}${BRAND.logoPath}`,
    description: BRAND.description,
    founder: {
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
      title: `${BRAND.name} | Freelance Website Developer in Chhatrapati Sambhajinagar & Aurangabad`,
      description:
        'MaharashtraCoders by Nikhil Thote, Freelance Website Developer in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Website Development plans from ₹1,999 to ₹19,999, Wedding Websites from ₹999, E-commerce, SEO, Logo, Graphic Design, App Development, and AI Automation.',
      robots: 'index, follow',
      ogType: 'website',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildPersonSchema(siteUrl),
        buildWebSiteSchema(siteUrl),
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
      robots: 'index, follow',
      ogType: 'website',
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(siteUrl),
        buildPersonSchema(siteUrl),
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
      robots: 'index, follow',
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
      robots: 'index, follow',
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
      robots: 'index, follow',
      ogType: 'website',
      breadcrumbs,
      schemas: [
        serviceSchema,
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
        robots: 'index, follow',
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
  } = getSiteConfig();
  const canonicalUrl = absoluteUrl(siteUrl, meta.path);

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
    meta.robots.startsWith('noindex')
      ? ''
      : `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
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
  const { siteUrl } = getSiteConfig();
  const canonicalUrl = absoluteUrl(siteUrl, meta.path);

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
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description,
  );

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
