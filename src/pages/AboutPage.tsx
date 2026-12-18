import { AppLink } from '../components/AppLink';
import { Breadcrumb } from '../components/Breadcrumb';
import { OwnerPhoto } from '../components/OwnerPhoto';
import { ServiceCta } from '../components/ServiceCta';
import { ABOUT_CONTENT } from '../data/about';
import { BRAND } from '../data/site';
import { getPageMeta } from '../lib/seo';

export function AboutPage() {
  const meta = getPageMeta('/about');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={meta.breadcrumbs} />
          <h1 className="page-hero-title">{ABOUT_CONTENT.headline}</h1>
          <p className="page-hero-lead">
            Frontend &amp; React Developer · Freelancer · Founder &amp; Creator
            of {BRAND.name} ({BRAND.domain})
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <OwnerPhoto
            priority
            reveal="hero-left"
            caption={`${BRAND.owner} — Founder of ${BRAND.name} & ${BRAND.profession}`}
          />

          <div className="prose-stack hero-enter-right">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <dl className="facts-list">
              <div className="fact-item">
                <dt className="fact-term">Studio &amp; Website</dt>
                <dd className="fact-value">
                  {BRAND.name} ({BRAND.domain})
                </dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Founder &amp; Creator</dt>
                <dd className="fact-value">{BRAND.owner}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Roles</dt>
                <dd className="fact-value">{BRAND.profession}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Frontend &amp; Tech Stack</dt>
                <dd className="fact-value">{BRAND.skillsSummary}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Education</dt>
                <dd className="fact-value">{BRAND.education}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Location</dt>
                <dd className="fact-value">{BRAND.location}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Completed Projects</dt>
                <dd className="fact-value">{BRAND.completedProjectsCount}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-term">Pricing</dt>
                <dd className="fact-value">{BRAND.pricing}</dd>
              </div>
            </dl>

            <div className="actions-row">
              <AppLink href="/contact" className="btn">
                Contact {BRAND.owner}
              </AppLink>
              <AppLink href="/website-development" className="btn btn--quiet">
                Explore Website Development
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <ServiceCta placement="about_cta" />
    </>
  );
}
