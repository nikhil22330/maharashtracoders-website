import {
  buildWeddingDemoRequestWhatsAppHref,
  buildWeddingEnquiryWhatsAppHref,
  getWeddingDemoUrl,
  WEDDING_PACKAGE_CONFIG,
} from '../data/wedding';
import { trackWeddingAction } from '../lib/analytics';
import { AppLink } from './AppLink';
import { TiltSurface } from './TiltSurface';

export function WeddingWebsitesSection() {
  const demoUrl = getWeddingDemoUrl();
  const hasLiveDemo = Boolean(demoUrl);
  const { demoCard } = WEDDING_PACKAGE_CONFIG;

  return (
    <section
      className="section wedding-compact-section"
      aria-label="Wedding Website pricing and demo preview"
    >
      <div className="container">
        <div className="wedding-compact-grid">
          <TiltSurface className="tilt-surface--fill" maxTilt={4} hoverScale={1.01}>
            <article className="wedding-price-card">
              <div className="wedding-price-head">
                <div className="wedding-card-top">
                  <span className="wedding-compact-badge">
                    {WEDDING_PACKAGE_CONFIG.packageTitle}
                  </span>
                  <span className="pricing-configurable-tag">Configurable</span>
                </div>

                <div className="wedding-price-row">
                  <p className="wedding-price-value">
                    {WEDDING_PACKAGE_CONFIG.priceDisplay}
                  </p>
                  <span className="wedding-price-note">
                    {WEDDING_PACKAGE_CONFIG.priceNote}
                  </span>
                </div>

                <p className="wedding-card-summary">
                  {WEDDING_PACKAGE_CONFIG.summary}
                </p>
              </div>

              <ul
                className="pricing-features wedding-features-list"
                aria-label="Wedding Website package inclusions"
              >
                {WEDDING_PACKAGE_CONFIG.features.map((item) => (
                  <li key={item} className="pricing-feature-item">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="pricing-check-icon"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="actions-row wedding-card-actions">
                <AppLink
                  href="/contact?plan=wedding-website"
                  className="btn"
                  onNavigate={() => trackWeddingAction('enquire')}
                >
                  Create Your Wedding Website
                </AppLink>
                <a
                  href={buildWeddingEnquiryWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--quiet"
                  onClick={() => trackWeddingAction('whatsapp_enquire')}
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>
          </TiltSurface>

          <TiltSurface className="tilt-surface--fill" maxTilt={4} hoverScale={1.01}>
            <article className="wedding-demo-card">
              <div className="wedding-demo-head">
                <div className="wedding-card-top">
                  <span className="wedding-compact-badge">
                    {hasLiveDemo
                      ? demoCard.badgeWhenReady
                      : demoCard.badgeWhenUnset}
                  </span>
                  <span className="pricing-configurable-tag">
                    {hasLiveDemo ? 'External preview' : 'Config-ready'}
                  </span>
                </div>

                <h2 className="wedding-demo-title">{demoCard.title}</h2>
                <p className="wedding-card-summary">
                  {hasLiveDemo
                    ? demoCard.descriptionReady
                    : demoCard.descriptionUnset}
                </p>

                {hasLiveDemo ? (
                  <div className="wedding-demo-url-box">
                    <span className="wedding-demo-url-label">Live Demo Link</span>
                    <p className="wedding-demo-url-value">{demoUrl}</p>
                  </div>
                ) : (
                  <div className="wedding-demo-url-box">
                    <span className="wedding-demo-url-label">
                      Configuration Location
                    </span>
                    <p className="wedding-demo-url-value">
                      src/data/wedding.ts → demoUrl (or VITE_WEDDING_DEMO_URL)
                    </p>
                  </div>
                )}
              </div>

              <div className="actions-row wedding-card-actions">
                {hasLiveDemo ? (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    onClick={() => trackWeddingAction('share_invite')}
                  >
                    View Demo Website
                  </a>
                ) : (
                  <a
                    href={buildWeddingDemoRequestWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    onClick={() => trackWeddingAction('whatsapp_enquire')}
                  >
                    Request Live Demo on WhatsApp
                  </a>
                )}
                <AppLink href="/contact?plan=wedding-website" className="btn btn--quiet">
                  Book Wedding Website (₹999)
                </AppLink>
              </div>
            </article>
          </TiltSurface>
        </div>
      </div>
    </section>
  );
}
