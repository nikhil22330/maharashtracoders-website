import { AppLink } from '../components/AppLink';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCta } from '../components/ServiceCta';
import { TiltSurface } from '../components/TiltSurface';
import { BLOG_POSTS } from '../data/blog';
import { BRAND } from '../data/site';
import { getPageMeta } from '../lib/seo';

export function BlogIndexPage() {
  const meta = getPageMeta('/blog');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={meta.breadcrumbs} />
          <h1 className="page-hero-title">{BRAND.name} Blog</h1>
          <p className="page-hero-lead">
            Practical articles by {BRAND.owner} on websites, e-commerce, local
            SEO, and building a clear digital presence in Maharashtra.
          </p>
        </div>
      </section>

      <section className="section section--well">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <TiltSurface
                key={post.slug}
                className="tilt-surface--fill"
                maxTilt={4}
                hoverScale={1.012}
              >
                <article className="blog-card">
                  <div>
                    <h2 className="blog-card-title">
                      <AppLink href={post.href} className="blog-card-link">
                        {post.title}
                      </AppLink>
                    </h2>
                    <p className="blog-card-excerpt">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="blog-card-footer">
                    <AppLink href={post.href} className="service-card-action">
                      Read article
                    </AppLink>
                  </div>
                </article>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta placement="blog_index_cta" />
    </>
  );
}
