import { BRAND, CONTACT } from '../data/site';
import { trackEmailClick, trackWhatsAppClick } from '../lib/analytics';
import { AppLink } from './AppLink';

interface ServiceCtaProps {
  heading?: string;
  description?: string;
  placement?: string;
}

export function ServiceCta({
  heading = 'Discuss your project with MaharashtraCoders',
  description = `Pricing is ${BRAND.pricing}. Reach out directly to Nikhil Thote in ${BRAND.shortLocation} via the inquiry form, WhatsApp, or email.`,
  placement = 'cta_band',
}: ServiceCtaProps) {
  return (
    <section className="section section--dark" aria-label="Project inquiry">
      <div className="container cta-band">
        <div className="cta-copy">
          <h2 className="section-title">{heading}</h2>
          <p className="section-lead">{description}</p>
        </div>

        <div className="actions-row">
          <AppLink href="/contact" className="btn btn--on-dark">
            Request a Quote
          </AppLink>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--quiet-on-dark"
            onClick={() => trackWhatsAppClick(placement)}
          >
            WhatsApp {CONTACT.whatsappDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="btn btn--quiet-on-dark"
            onClick={() => trackEmailClick(placement)}
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
