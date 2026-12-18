import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { AppLink } from '../components/AppLink';
import { FaqList } from '../components/FaqList';
import type { HeroPointerRef } from '../components/Hero3DScene';
import { Hero3DStage } from '../components/Hero3DStage';
import { OwnerPhoto } from '../components/OwnerPhoto';
import { PricingPlansSlider } from '../components/PricingPlansSlider';
import { ServiceCta } from '../components/ServiceCta';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { TiltSurface } from '../components/TiltSurface';
import { ABOUT_CONTENT } from '../data/about';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SERVICES } from '../data/services';
import { BRAND, CONTACT, HOME_FAQS } from '../data/site';
import { trackWhatsAppClick } from '../lib/analytics';

function renderCleanDomain(domain: string) {
  const parts = domain.split('.');
  return parts.map((part, idx) => (
    <span key={`${part}-${idx}`}>
      {part}
      {idx < parts.length - 1 ? (
        <>
          .<wbr />
        </>
      ) : null}
    </span>
  ));
}

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const heroPointerRef = useRef<HeroPointerRef>({ x: 0, y: 0 });

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    heroPointerRef.current.x = nx;
    heroPointerRef.current.y = ny;
  };

  const handleHeroPointerLeave = () => {
    heroPointerRef.current.x = 0;
    heroPointerRef.current.y = 0;
  };

  return (
    <>
      <section
        ref={heroRef}
        className="hero-section"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
      >
        <Hero3DStage pointerRef={heroPointerRef} />

        <div className="container hero-grid hero-grid--solo">
          <div className="hero-copy hero-copy-3d">
            <p
              className="hero-identity hero-enter"
              style={{ '--enter-step': 0 } as CSSProperties}
            >
              {BRAND.name} · Created by {BRAND.owner}
            </p>
            <h1
              className="hero-title hero-enter"
              style={{ '--enter-step': 1 } as CSSProperties}
            >
              Frontend &amp; Freelance Website Developer in Chhatrapati
              Sambhajinagar
            </h1>
            <p
              className="hero-summary hero-enter"
              style={{ '--enter-step': 2 } as CSSProperties}
            >
              Websites, online stores, wedding invitations, SEO, logos,
              graphics, apps, and AI automation for businesses and celebrations
              in {BRAND.shortLocation}.
            </p>
            <div
              className="actions-row hero-enter"
              style={{ '--enter-step': 3 } as CSSProperties}
            >
              <AppLink href="/contact" className="btn">
                Request a Quote
              </AppLink>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--quiet"
                onClick={() => trackWhatsAppClick('hero')}
              >
                WhatsApp {CONTACT.whatsappDisplay}
              </a>
              <AppLink href="/#pricing" className="btn btn--quiet">
                View Website Plans
              </AppLink>
            </div>
          </div>

          <div className="hero-stage-spacer" aria-hidden="true" />
        </div>
      </section>

      <PricingPlansSlider />

      <section id="portfolio" className="section">
        <div className="container">
          <div className="portfolio-header-grid">
            <div className="section-header section-header--compact gsap-section-header">
              <h2 className="section-title">Selected Portfolio Links</h2>
              <p className="section-lead">
                Live external websites shared from {PORTFOLIO_DATA.completedCount}{' '}
                completed projects by {BRAND.owner}. Each link opens in a new
                tab.
              </p>
            </div>
            <div className="portfolio-count-float">
              <TiltSurface maxTilt={6} hoverScale={1.02}>
                <div className="portfolio-count-block">
                  <span className="portfolio-count-number">
                    {PORTFOLIO_DATA.completedCount}
                  </span>
                  <span className="portfolio-count-label">
                    Completed projects reported
                  </span>
                </div>
              </TiltSurface>
            </div>
          </div>

          <ul className="portfolio-grid">
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <li
                key={project.id}
                className="portfolio-item gsap-portfolio-card"
              >
                <div className="portfolio-depth-wrap">
                  <TiltSurface
                    className="tilt-surface--fill"
                    maxTilt={6}
                    hoverScale={1.02}
                  >
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio-card"
                      aria-label={`Visit ${project.displayUrl} (opens in a new tab)`}
                    >
                      <div>
                        <div className="portfolio-card-top">
                          <span className="portfolio-index">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="portfolio-status">Live website</span>
                        </div>
                        <span className="portfolio-domain">
                          {renderCleanDomain(project.displayUrl)}
                        </span>
                      </div>
                      <div className="portfolio-card-footer">
                        <span className="portfolio-open-pill">
                          <span>Open Live Website</span>
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 14 14"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M5.5 2.5H11.5V8.5M11.2 2.8L3.2 10.8"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="portfolio-external-note">New tab</span>
                      </div>
                    </a>
                  </TiltSurface>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesShowcase />

      <section id="studio-overview" className="section">
        <div className="container overview-showcase-grid">
          <div className="hero-photo-3d">
            <div className="hero-photo-float">
              <OwnerPhoto
                reveal="up"
                caption={`${BRAND.owner} — Founder of ${BRAND.name} & ${BRAND.profession} (${BRAND.shortLocation})`}
              />
            </div>
          </div>

          <div className="studio-overview-copy gsap-section-header">
            <span className="eyebrow">Studio Snapshot</span>
            <h2 className="section-title">
              Built directly by {BRAND.owner} in Chhatrapati Sambhajinagar
            </h2>
            <p className="section-lead">
              Founded and coded by {BRAND.owner} ({BRAND.profession}): every
              website, wedding invitation, online store, and SEO build is
              crafted hands-on with Website Development plans from ₹1,999, Wedding
              Websites from ₹999, and direct WhatsApp communication.
            </p>
            <div className="hero-meta-row" aria-label="Studio overview">
              <div className="hero-stat">
                <span className="hero-stat-value">
                  {BRAND.completedProjectsCount}
                </span>
                <span className="hero-stat-label">Completed Projects</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">{SERVICES.length}</span>
                <span className="hero-stat-label">Digital Services</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">
                  {BRAND.websitePlansSummary}
                </span>
                <span className="hero-stat-label">Website Dev Plans</span>
              </div>
            </div>
            <div className="actions-row">
              <AppLink href="/contact" className="btn">
                Start Your Project
              </AppLink>
              <AppLink href="/about" className="btn btn--quiet">
                About {BRAND.owner}
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section id="about-intro" className="section section--well">
        <div className="container about-split gsap-about-panel">
          <div>
            <h2 className="section-title">
              About {BRAND.owner} — Founder &amp; Frontend Developer
            </h2>
          </div>
          <div className="prose-stack">
            <p>{ABOUT_CONTENT.homeIntro}</p>
            <p>{ABOUT_CONTENT.paragraphs[4]}</p>
            <div className="actions-row">
              <AppLink href="/about" className="btn btn--quiet">
                Read full About Me
              </AppLink>
              <AppLink href="/blog" className="btn btn--quiet">
                Read the Blog
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section" aria-labelledby="home-faq-title">
        <div className="container">
          <div className="section-header gsap-section-header">
            <span className="eyebrow">Quick Answers</span>
            <h2 id="home-faq-title" className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-lead">
              Direct answers about {BRAND.owner}, {BRAND.name}, website plans
              from ₹1,999 to ₹19,999, and Wedding Websites starting at ₹999.
            </p>
          </div>

          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <ServiceCta placement="home_cta" />
    </>
  );
}
