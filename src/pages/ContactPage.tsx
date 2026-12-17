import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { BRAND, CONTACT } from '../data/site';
import {
  trackEmailClick,
  trackSocialClick,
  trackWhatsAppClick,
} from '../lib/analytics';
import { getPageMeta } from '../lib/seo';

export function ContactPage() {
  const meta = getPageMeta('/contact');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={meta.breadcrumbs} />
          <h1 className="page-hero-title">Contact {BRAND.name}</h1>
          <p className="page-hero-lead">
            Reach out to {CONTACT.name} in {BRAND.shortLocation}, India via
            WhatsApp, email, or the inquiry form below. Pricing is{' '}
            {BRAND.pricing}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-panel">
            <h2>Direct contact details</h2>
            <dl className="contact-dl">
              <div className="contact-dl-row">
                <dt>Name</dt>
                <dd>{CONTACT.name}</dd>
              </div>
              <div className="contact-dl-row">
                <dt>Brand</dt>
                <dd>{BRAND.name}</dd>
              </div>
              <div className="contact-dl-row">
                <dt>Location</dt>
                <dd>{BRAND.location}</dd>
              </div>
              <div className="contact-dl-row">
                <dt>Pricing</dt>
                <dd>{BRAND.pricing}</dd>
              </div>
              <div className="contact-dl-row">
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('contact_panel')}
                  >
                    {CONTACT.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="contact-dl-row">
                <dt>Email</dt>
                <dd>
                  <a
                    href={CONTACT.emailHref}
                    onClick={() => trackEmailClick('contact_panel')}
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="contact-dl-row">
                <dt>Social profiles</dt>
                <dd>
                  <div className="actions-row">
                    {CONTACT.socials.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--quiet"
                        onClick={() => trackSocialClick(social.id)}
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </dd>
              </div>
            </dl>

            <div className="actions-row">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                onClick={() => trackWhatsAppClick('contact_primary')}
              >
                Chat on WhatsApp
              </a>
              <a
                href={CONTACT.emailHref}
                className="btn btn--quiet"
                onClick={() => trackEmailClick('contact_primary')}
              >
                Send Email
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
