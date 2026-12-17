import { AppLink } from '../components/AppLink';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCta } from '../components/ServiceCta';
import type { BlogPost } from '../data/blog';
import { BRAND } from '../data/site';
import { getPageMeta } from '../lib/seo';

interface BlogPostPageProps {
  post: BlogPost;
}

export function BlogPostPage({ post }: BlogPostPageProps) {
  const meta = getPageMeta(post.href);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={meta.breadcrumbs} />
          <h1 className="page-hero-title">{post.title}</h1>
          <div className="article-meta">
            <span>
              By {BRAND.owner}, {BRAND.name}
            </span>
            <span>{BRAND.shortLocation}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-body">
          <p className="section-lead">{post.excerpt}</p>

          {post.sections.map((section) => (
            <section key={section.heading} className="article-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <div className="actions-row article-footer-actions">
            <AppLink href={post.relatedServiceSlug} className="btn">
              Explore {post.relatedServiceLabel}
            </AppLink>
            <AppLink href="/blog" className="btn btn--quiet">
              All Blog Articles
            </AppLink>
          </div>
        </div>
      </section>

      <ServiceCta placement={`blog_${post.slug}`} />
    </>
  );
}
