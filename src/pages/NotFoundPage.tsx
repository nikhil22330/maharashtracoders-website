import { AppLink } from '../components/AppLink';
import { BRAND } from '../data/site';

export function NotFoundPage() {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 className="page-hero-title">Page not found</h1>
        <p className="page-hero-lead">
          The page you requested does not exist on {BRAND.name}. Use the links
          below to return to the main pages.
        </p>
        <div className="actions-row actions-row--spaced">
          <AppLink href="/" className="btn">
            Back to Home
          </AppLink>
          <AppLink href="/contact" className="btn btn--quiet">
            Contact {BRAND.owner}
          </AppLink>
          <AppLink href="/blog" className="btn btn--quiet">
            View Blog
          </AppLink>
        </div>
      </div>
    </section>
  );
}
