import { SERVICES } from '../data/services';
import { BRAND, CONTACT, PRIMARY_NAV } from '../data/site';
import {
  trackEmailClick,
  trackSocialClick,
  trackWhatsAppClick,
} from '../lib/analytics';
import { withBasePath } from '../lib/router';
import { AppLink } from './AppLink';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-frame">
              <img
                src={withBasePath(BRAND.logoPath)}
                alt={BRAND.logoAlt}
                width={BRAND.logoWidth}
                height={BRAND.logoHeight}
                decoding="async"
                className="footer-logo-img"
              />
            </div>
            <span className="footer-brand-name">{BRAND.name}</span>
            <p className="footer-text">
              {BRAND.owner}, {BRAND.profession} in {BRAND.shortLocation}, India.
            </p>
            <p className="footer-text">Pricing: {BRAND.pricing}</p>
          </div>

          <div>
            <h2 className="footer-col-title">Pages</h2>
            <ul className="footer-links">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <AppLink href={item.href} className="footer-link">
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Services</h2>
            <ul className="footer-links">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <AppLink href={service.slug} className="footer-link">
                    {service.navTitle}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Connect</h2>
            <ul className="footer-links">
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  onClick={() => trackWhatsAppClick('footer')}
                >
                  WhatsApp: {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailHref}
                  className="footer-link"
                  onClick={() => trackEmailClick('footer')}
                >
                  {CONTACT.email}
                </a>
              </li>
              {CONTACT.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="footer-link"
                    onClick={() => trackSocialClick(social.id)}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {BRAND.name} — Founded &amp; Built by {BRAND.owner}
          </span>
          <span>{BRAND.location}</span>
        </div>
      </div>
    </footer>
  );
}
