export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailBlock {
  heading: string;
  body: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  navTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  shortSummary: string;
  intro: string;
  audienceLead: string;
  details: readonly ServiceDetailBlock[];
  relatedSlugs: readonly string[];
  faqs: readonly ServiceFaq[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'website-development',
    slug: '/website-development',
    navTitle: 'Website Development',
    title: 'Website Development',
    seoTitle:
      'Website Developer in Chhatrapati Sambhajinagar | Website Development Services | MaharashtraCoders',
    seoDescription:
      'Custom Website Development by Nikhil Thote at MaharashtraCoders in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Responsive, user-friendly, SEO-friendly websites. Quote on Request.',
    shortSummary:
      'Responsive, user-friendly, and SEO-friendly websites built for businesses, startups, and individuals.',
    intro:
      'As a Freelance Website Developer in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, I build modern websites through MaharashtraCoders that present your business clearly on desktop, tablet, and mobile screens.',
    audienceLead:
      'Designed for local businesses, startups, entrepreneurs, and professionals across Chhatrapati Sambhajinagar, Aurangabad, and Maharashtra seeking a dependable online presence.',
    details: [
      {
        heading: 'Mobile-first responsive layout',
        body: 'Every website is structured so visitors on mobile phones, tablets, and desktop monitors can read information clearly and reach your contact channels without friction.',
      },
      {
        heading: 'Clean structure and performance focus',
        body: 'Pages are organized around semantic HTML, clear typography, balanced spacing, and fast loading so visitors find what they need quickly.',
      },
      {
        heading: 'Search-ready foundation',
        body: 'Core technical elements including clean URLs, clear headings, meta descriptions, and structured metadata are built into the site from the start.',
      },
      {
        heading: 'Direct communication pathways',
        body: 'Clear calls to action connect visitors to your WhatsApp, email, and inquiry form so potential customers can reach you easily.',
      },
    ],
    relatedSlugs: ['/ecommerce-development', '/seo-services', '/logo-design'],
    faqs: [
      {
        question: 'How is pricing structured for Website Development?',
        answer:
          'Pricing is Quote on Request. Every website scope varies based on page count, design requirements, and content readiness, so share your project goals via WhatsApp, email, or the contact form for a custom quote.',
      },
      {
        question: 'Will my website work properly on mobile phones?',
        answer:
          'Yes. Every website is built with responsive design so navigation, typography, images, and contact links adapt cleanly across mobile phones, tablets, and desktops.',
      },
      {
        question: 'Can you redesign an existing business website?',
        answer:
          'Yes. If you already have a website and want cleaner visual presentation, mobile responsiveness, or better structure, you can request a quote for a full refresh.',
      },
      {
        question: 'Do you work with clients outside Chhatrapati Sambhajinagar?',
        answer:
          'Yes. While MaharashtraCoders is based in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, projects are handled for businesses and individuals across Maharashtra and beyond.',
      },
    ],
  },
  {
    id: 'ecommerce-development',
    slug: '/ecommerce-development',
    navTitle: 'E-commerce Development',
    title: 'E-commerce Website Development',
    seoTitle:
      'E-commerce Website Developer in Maharashtra | E-commerce Development | MaharashtraCoders',
    seoDescription:
      'E-commerce Website Development by MaharashtraCoders (Nikhil Thote) in Chhatrapati Sambhajinagar, Maharashtra. Mobile-friendly product storefronts built to help businesses sell online. Quote on Request.',
    shortSummary:
      'User-friendly online stores structured for browsing products clearly on mobile and desktop.',
    intro:
      'MaharashtraCoders provides E-commerce Website Development for businesses and growing brands in Chhatrapati Sambhajinagar, Aurangabad, and across Maharashtra that want to present and sell products online.',
    audienceLead:
      'Built for retail businesses, local merchants, and emerging brands moving from offline catalogs or social DMs to an organized online store.',
    details: [
      {
        heading: 'Clear product organization',
        body: 'Categories, product pages, and navigation are arranged so customers can browse offerings and inspect key details without confusion.',
      },
      {
        heading: 'Mobile shopping usability',
        body: 'Because many local shoppers browse from phones, product views, filters, and checkout or inquiry flows are designed for smaller touch screens first.',
      },
      {
        heading: 'SEO-friendly store structure',
        body: 'Clean URLs, descriptive headings, and organized product metadata help search engines understand the catalog structure.',
      },
      {
        heading: 'Focused performance and clarity',
        body: 'Unnecessary visual clutter is avoided so product images, descriptions, and buying steps remain the center of attention.',
      },
    ],
    relatedSlugs: ['/website-development', '/seo-services', '/graphic-design'],
    faqs: [
      {
        question: 'What does an E-commerce Website Development quote depend on?',
        answer:
          'Pricing is Quote on Request and depends on catalog size, product variations, store structure, and any specific inquiry or storefront requirements you outline when contacting MaharashtraCoders.',
      },
      {
        question: 'Is an e-commerce website suitable for a local business in Maharashtra?',
        answer:
          'Yes. An e-commerce site helps local shops and brands in Chhatrapati Sambhajinagar, Aurangabad, and across Maharashtra present products round the clock rather than relying solely on store hours.',
      },
      {
        question: 'Can SEO Services be combined with an online store?',
        answer:
          'Yes. Pairing E-commerce Website Development with SEO Services helps structure category pages, titles, and local search signals from launch.',
      },
      {
        question: 'How do I start an e-commerce project with MaharashtraCoders?',
        answer:
          'Share your product type, approximate catalog size, and business details through the Contact page, WhatsApp, or email to receive a project quote.',
      },
    ],
  },
  {
    id: 'seo-services',
    slug: '/seo-services',
    navTitle: 'SEO Services',
    title: 'SEO Services',
    seoTitle:
      'SEO Expert in Chhatrapati Sambhajinagar | SEO Services Aurangabad | MaharashtraCoders',
    seoDescription:
      'Technical and Local SEO Services by MaharashtraCoders in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Clean HTML structure, metadata, sitemaps, and search visibility setup. Quote on Request.',
    shortSummary:
      'On-page and technical SEO structure to help customers discover your business in search.',
    intro:
      'MaharashtraCoders provides SEO Services focused on helping businesses in Chhatrapati Sambhajinagar, Aurangabad, and Maharashtra establish clean technical structure and clear local search signals.',
    audienceLead:
      'Practical on-page and technical search optimization for business websites, service providers, and local stores looking to improve crawlability and visibility.',
    details: [
      {
        heading: 'Technical SEO foundation',
        body: 'Work covers clean URL paths, semantic HTML5 headings, XML sitemaps, robots.txt configuration, canonical tags, and crawlable content structure.',
      },
      {
        heading: 'Unique metadata per page',
        body: 'Each page receives a clear, distinct title tag, meta description, Open Graph tags, and structured data tailored to its actual topic.',
      },
      {
        heading: 'Local SEO relevance',
        body: 'Content and headings are aligned naturally with the cities and regions your business serves, such as Chhatrapati Sambhajinagar, Aurangabad, and Maharashtra, without keyword stuffing.',
      },
      {
        heading: 'Core Web Vitals attention',
        body: 'Page speed, image sizing, and clean CSS/JS delivery are reviewed to support strong mobile usability and search indexing readiness.',
      },
    ],
    relatedSlugs: ['/website-development', '/ecommerce-development', '/ai-automation'],
    faqs: [
      {
        question: 'Do you guarantee top Google rankings?',
        answer:
          'No honest provider can guarantee specific search rankings, as search engines control ranking algorithms. MaharashtraCoders focuses on clean technical setup, accurate structure, and relevant on-page clarity.',
      },
      {
        question: 'What is included when preparing a website for Google Search Console?',
        answer:
          'Pages are prepared with valid metadata, XML sitemap generation, robots.txt directives, and verification tag support so you can submit and monitor your domain in Search Console.',
      },
      {
        question: 'Can you optimize an existing website rather than building a new one?',
        answer:
          'Yes. Share your existing website URL on the Contact page or via WhatsApp, and I will review what on-page or structural updates are needed and share a quote.',
      },
      {
        question: 'How much do SEO Services cost?',
        answer:
          'All SEO Services are priced as Quote on Request based on website size and scope.',
      },
    ],
  },
  {
    id: 'logo-design',
    slug: '/logo-design',
    navTitle: 'Logo Design',
    title: 'Logo Design',
    seoTitle:
      'Logo Design in Chhatrapati Sambhajinagar | Brand Identity | MaharashtraCoders',
    seoDescription:
      'Minimal, versatile Logo Design by MaharashtraCoders (Nikhil Thote) in Chhatrapati Sambhajinagar, Maharashtra for startups, local businesses, and digital brands. Quote on Request.',
    shortSummary:
      'Clean, memorable brand marks designed to look sharp on websites, social profiles, and print.',
    intro:
      'MaharashtraCoders creates clean Logo Design work for businesses, startups, and personal brands in Chhatrapati Sambhajinagar (Aurangabad) and across Maharashtra.',
    audienceLead:
      'Built for new ventures establishing their first visual identity and existing businesses replacing cluttered marks with clear, scalable design.',
    details: [
      {
        heading: 'Scalable simplicity',
        body: 'Logos are designed to remain legible at small sizes such as browser favicons and mobile headers as well as larger banners.',
      },
      {
        heading: 'Balanced contrast and geometry',
        body: 'Clean proportions and strong black-and-white contrast ensure a mark works reliably before any color variation is applied.',
      },
      {
        heading: 'Digital and print readiness',
        body: 'Marks are prepared with practical web and everyday brand placement in mind across websites, social avatars, and marketing collateral.',
      },
      {
        heading: 'Cohesive website alignment',
        body: 'When paired with Website Development or Graphic Design, the logo integrates naturally into the site header, typography, and layout.',
      },
    ],
    relatedSlugs: ['/graphic-design', '/website-development', '/ecommerce-development'],
    faqs: [
      {
        question: 'Can I request a Logo Design together with a new website?',
        answer:
          'Yes. Many businesses request Logo Design alongside Website Development so their brand identity and website presentation match cleanly from day one.',
      },
      {
        question: 'What details should I share before requesting a logo quote?',
        answer:
          'Share your brand name, what your business does, who your customers are, and any style preferences via WhatsApp, email, or the Contact form.',
      },
      {
        question: 'How is Logo Design priced?',
        answer:
          'Pricing is Quote on Request depending on the project brief and deliverables needed.',
      },
    ],
  },
  {
    id: 'graphic-design',
    slug: '/graphic-design',
    navTitle: 'Graphic Design',
    title: 'Graphic Design',
    seoTitle:
      'Graphic Design Services in Chhatrapati Sambhajinagar & Aurangabad | MaharashtraCoders',
    seoDescription:
      'Clean, purpose-driven Graphic Design by MaharashtraCoders in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra for digital assets, social graphics, and brand visuals. Quote on Request.',
    shortSummary:
      'Visual assets and digital graphics structured with clear typography, hierarchy, and restraint.',
    intro:
      'MaharashtraCoders offers Graphic Design services for businesses, entrepreneurs, and digital projects in Chhatrapati Sambhajinagar (Aurangabad) and Maharashtra.',
    audienceLead:
      'Focused on crisp visual communication for digital campaigns, website imagery, promotional banners, and social profile visuals.',
    details: [
      {
        heading: 'Clear visual hierarchy',
        body: 'Layouts prioritize readable typography and balanced white space so viewers immediately grasp the message.',
      },
      {
        heading: 'Consistent brand tone',
        body: 'Colors, typography, and spacing stay aligned with your existing logo and website presence.',
      },
      {
        heading: 'Web and social format awareness',
        body: 'Graphics are composed cleanly for screen clarity across mobile feeds, website sections, and digital listings.',
      },
      {
        heading: 'Revision-friendly delivery',
        body: 'Designs are structured thoughtfully so adjustments to copy or sizing remain clean.',
      },
    ],
    relatedSlugs: ['/logo-design', '/wedding-websites', '/website-development'],
    faqs: [
      {
        question: 'What types of Graphic Design work can I request?',
        answer:
          'You can request digital brand graphics, website visual assets, social media post layouts, and promotional banners. Share your exact requirement for a quote.',
      },
      {
        question: 'Can Graphic Design match my existing logo?',
        answer:
          'Yes. If you already have brand guidelines or a logo, graphics can be designed around your existing visual identity.',
      },
      {
        question: 'How is pricing determined?',
        answer:
          'Pricing is Quote on Request based on the number and type of graphics needed.',
      },
    ],
  },
  {
    id: 'app-development',
    slug: '/app-development',
    navTitle: 'App Development',
    title: 'App Development',
    seoTitle:
      'App Development Services in Chhatrapati Sambhajinagar | MaharashtraCoders',
    seoDescription:
      'User-friendly App Development services by MaharashtraCoders (Nikhil Thote) in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra for startups and businesses. Quote on Request.',
    shortSummary:
      'Functional, responsive application interfaces and digital tools tailored to your workflow.',
    intro:
      'MaharashtraCoders provides App Development for startups, businesses, and individuals looking for clean, user-friendly digital applications.',
    audienceLead:
      'Focused on clear interface structure, responsive usability, and practical workflows aligned to your specific business requirements.',
    details: [
      {
        heading: 'User-centered interface design',
        body: 'Screens, navigation flows, and actions are organized around clarity so users can complete tasks smoothly.',
      },
      {
        heading: 'Responsive and accessible architecture',
        body: 'Controls, readable text, and predictable states support reliable daily use across devices.',
      },
      {
        heading: 'Scoped to real business needs',
        body: 'Features are planned around your actual workflow rather than adding unnecessary complexity.',
      },
      {
        heading: 'Connected web presence',
        body: 'Can be paired with Website Development and AI Automation when your project spans a public site and interactive workflows.',
      },
    ],
    relatedSlugs: ['/website-development', '/ai-automation', '/ecommerce-development'],
    faqs: [
      {
        question: 'How do we define the scope for an App Development project?',
        answer:
          'Start by sharing what problem the application needs to solve, who will use it, and the core screens or actions required. Based on your brief, MaharashtraCoders prepares a Quote on Request.',
      },
      {
        question: 'Can an app project pair with a marketing website?',
        answer:
          'Yes. You can combine App Development with Website Development and SEO Services so customers can discover your product and use it seamlessly.',
      },
      {
        question: 'What is the pricing for App Development?',
        answer:
          'Pricing is Quote on Request after reviewing your functional requirements.',
      },
    ],
  },
  {
    id: 'ai-automation',
    slug: '/ai-automation',
    navTitle: 'AI Automation',
    title: 'AI Automation',
    seoTitle:
      'AI Automation Services in Chhatrapati Sambhajinagar | MaharashtraCoders',
    seoDescription:
      'Practical AI Automation workflows by MaharashtraCoders (Nikhil Thote) in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra to streamline digital tasks for businesses. Quote on Request.',
    shortSummary:
      'Thoughtful workflow automation that helps businesses handle repetitive digital tasks efficiently.',
    intro:
      'MaharashtraCoders offers AI Automation solutions designed to help local businesses, startups, and entrepreneurs simplify repetitive digital processes cleanly and reliably.',
    audienceLead:
      'Built for teams and solo founders seeking practical automation connected to their website, inquiries, or content operations.',
    details: [
      {
        heading: 'Process-first evaluation',
        body: 'Automation starts by looking at repetitive manual steps in your current workflow and identifying where automation saves real time.',
      },
      {
        heading: 'Clean human oversight',
        body: 'Workflows are designed so owners stay in control of customer communication, data accuracy, and approvals.',
      },
      {
        heading: 'Website and tool connectivity',
        body: 'Automation can connect alongside your Website Development, inquiry handling, or internal digital tools when required.',
      },
      {
        heading: 'Clear security boundaries',
        body: 'API keys, credentials, and business data are kept isolated in secure configuration rather than exposed in client-side code.',
      },
    ],
    relatedSlugs: ['/app-development', '/website-development', '/seo-services'],
    faqs: [
      {
        question: 'What kind of tasks can AI Automation help with?',
        answer:
          'Examples include routing structured inquiry information, summarizing incoming requests, or streamlining repetitive content and administrative workflows tailored to your tools.',
      },
      {
        question: 'Do I need an existing website before adding AI Automation?',
        answer:
          'Not necessarily, though AI Automation often works well alongside a structured website or application.',
      },
      {
        question: 'How is AI Automation priced?',
        answer:
          'Pricing is Quote on Request depending on the workflow steps and integrations required.',
      },
    ],
  },
  {
    id: 'wedding-websites',
    slug: '/wedding-websites',
    navTitle: 'Wedding Websites',
    title: 'Wedding Websites',
    seoTitle:
      'Wedding Websites Starting at ₹999 | Digital Wedding Invitation Website | MaharashtraCoders',
    seoDescription:
      'Custom Wedding Websites starting at ₹999 by Nikhil Thote at MaharashtraCoders in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Clean mobile digital wedding invitations with ceremony schedule, map links, gallery, and WhatsApp RSVP.',
    shortSummary:
      'Custom digital wedding invitation websites starting at ₹999 with schedule, map directions, and WhatsApp RSVP.',
    intro:
      'MaharashtraCoders designs mobile-friendly Wedding Websites starting at ₹999 so couples and families across Chhatrapati Sambhajinagar, Aurangabad, and Maharashtra can share one clean invitation link.',
    audienceLead:
      'Built for weddings, engagements, and family celebrations that want a single easy-to-share page with event timings, venue map links, photos, and quick WhatsApp responses.',
    details: [
      {
        heading: 'Ceremony schedule & timings',
        body: 'Present Haldi, Sangeet, Vivah Muhurat, and Reception dates cleanly so every guest knows when each event begins.',
      },
      {
        heading: 'Venue & Google Maps direction link',
        body: 'Attach direct Google Maps links for your marriage lawn or hall so outstation guests reach the venue without confusion.',
      },
      {
        heading: 'Shareable invitation & gallery',
        body: 'Share one clean link across WhatsApp groups and showcase couple photographs in a mobile-first responsive layout.',
      },
      {
        heading: 'WhatsApp RSVP & family details',
        body: 'Allow invited relatives and friends to confirm attendance directly on WhatsApp without complex app logins.',
      },
    ],
    relatedSlugs: ['/website-development', '/logo-design', '/graphic-design'],
    faqs: [
      {
        question: 'What is the starting price for a Wedding Website?',
        answer:
          'Wedding Websites start at ₹999 for a clean, single-link celebration website covering couple details, event schedule, Google Maps venue link, photo gallery section, and WhatsApp RSVP button. Custom multi-event additions can be scoped on request.',
      },
      {
        question: 'Can guests open the wedding invite easily on mobile phones?',
        answer:
          'Yes. Every Wedding Website is designed mobile-first so guests opening the link from WhatsApp can read timings, tap Google Maps directions, and message on WhatsApp smoothly.',
      },
      {
        question: 'How do I view a demo or start my Wedding Website?',
        answer:
          'Use the Wedding Demo Website card above to inspect the configured demo or request a live demo via WhatsApp, then click Create Your Wedding Website to share your ceremony date and requirements.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
