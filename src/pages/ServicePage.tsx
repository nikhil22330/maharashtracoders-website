import { AppLink } from '../components/AppLink';
import { Breadcrumb } from '../components/Breadcrumb';
import { FaqList } from '../components/FaqList';
import { ServiceCta } from '../components/ServiceCta';
import { TiltSurface } from '../components/TiltSurface';
import { WeddingWebsitesSection } from '../components/WeddingWebsitesSection';
import { buildWeddingEnquiryWhatsAppHref } from '../data/wedding';
import { getServiceBySlug, type ServiceItem } from '../data/services';
import { BRAND, CONTACT } from '../data/site';
import { trackWhatsAppClick } from '../lib/analytics';
import { getPageMeta } from '../lib/seo';

interface ServicePageProps {
  service: ServiceItem;
}

export function ServicePage({ service }: ServicePageProps) {
  const meta = getPageMeta(service.slug);
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={meta.breadcrumbs} />
          <h1 className="page-hero-title">{service.title}</h1>
          <p className="page-hero-lead">{service.intro}</p>
          <div className="actions-row actions-row--spaced">
            <AppLink
              href={
                service.id === 'wedding-websites'
                  ? '/contact?plan=wedding-website'
                  : '/contact'
              }
              className="btn"
            >
              {service.id === 'wedding-websites'
                ? 'Create Your Wedding Website'
                : 'Request a Quote'}
            </AppLink>
            <a
              href={
                service.id === 'wedding-websites'
                  ? buildWeddingEnquiryWhatsAppHref()
                  : CONTACT.whatsappHref
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--quiet"
              onClick={() => trackWhatsAppClick(`service_${service.id}`)}
            >
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
            {service.id === 'website-development' && (
              <AppLink href="/#pricing" className="btn btn--quiet">
                Compare Plans (₹1,999–₹19,999)
              </AppLink>
            )}
          </div>
        </div>
      </section>

      {service.id === 'wedding-websites' && <WeddingWebsitesSection />}

      <section className="section section--well">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What this service covers</h2>
            <p className="section-lead">{service.audienceLead}</p>
          </div>

          <div className="details-grid">
            {service.details.map((item) => (
              <TiltSurface
                key={item.heading}
                className="tilt-surface--fill"
                maxTilt={4}
                hoverScale={1.01}
              >
                <article className="detail-block">
                  <h3 className="detail-heading">{item.heading}</h3>
                  <p>{item.body}</p>
                </article>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Frequently asked questions</h2>
            <p className="section-lead">
              Clear answers about {service.title} with {BRAND.name} (
              {service.id === 'wedding-websites'
                ? 'Starting at ₹999'
                : `Pricing: ${BRAND.pricing}`}
              ).
            </p>
          </div>

          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section className="section section--well">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Related services</h2>
            <p className="section-lead">
              Explore other digital services offered by {BRAND.owner} at{' '}
              {BRAND.name}.
            </p>
          </div>

          <div className="related-grid">
            {relatedServices.map((related) => (
              <TiltSurface
                key={related.id}
                className="tilt-surface--fill"
                maxTilt={4.5}
                hoverScale={1.012}
              >
                <AppLink
                  href={related.slug}
                  className="service-card"
                >
                  <div>
                    <h3 className="service-card-title">{related.title}</h3>
                    <p className="service-card-desc">{related.shortSummary}</p>
                  </div>
                  <span className="service-card-action">
                    View {related.navTitle}
                  </span>
                </AppLink>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta
        heading={
          service.id === 'wedding-websites'
            ? `Create Your Wedding Website with ${BRAND.name}`
            : `Start ${service.title} with ${BRAND.name}`
        }
        description={
          service.id === 'wedding-websites'
            ? `Starting at ₹999 (scope configurable per ceremony requirements). Reach out directly to ${BRAND.owner} in ${BRAND.shortLocation} via the inquiry form, WhatsApp, or email.`
            : undefined
        }
        placement={`service_bottom_${service.id}`}
      />
    </>
  );
}
