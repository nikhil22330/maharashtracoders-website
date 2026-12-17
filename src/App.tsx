import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { getBlogPostBySlug } from './data/blog';
import { getServiceBySlug } from './data/services';
import { REDIRECT_RULES } from './data/site';
import { trackPageView, trackServiceView } from './lib/analytics';
import { normalizePath, RouterProvider, useRouter } from './lib/router';
import { initGsapScroll3D } from './lib/gsapScroll3D';
import { getPageMeta, syncClientHead } from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServicePage } from './pages/ServicePage';

function PageContent() {
  const { path, navigate } = useRouter();

  useEffect(() => {
    const redirect = REDIRECT_RULES.find((rule) => rule.from === path);
    if (redirect) {
      navigate(redirect.to);
    }
  }, [path, navigate]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    const revealInView = () => {
      const limit = (window.innerHeight || document.documentElement.clientHeight) * 0.98;
      for (const node of nodes) {
        if (node.classList.contains('is-in')) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top < limit && rect.bottom > 0) {
          node.classList.add('is-in');
        }
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -2% 0px', threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    const timerId = window.setTimeout(revealInView, 40);
    return () => {
      window.clearTimeout(timerId);
      observer.disconnect();
    };
  }, [path]);

  useEffect(() => initGsapScroll3D(), [path]);

  if (path === '/') {
    return <HomePage />;
  }
  if (path === '/about') {
    return <AboutPage />;
  }
  if (path === '/contact') {
    return <ContactPage />;
  }
  if (path === '/blog') {
    return <BlogIndexPage />;
  }

  const service = getServiceBySlug(path);
  if (service) {
    return <ServicePage service={service} />;
  }

  if (path.startsWith('/blog/')) {
    const post = getBlogPostBySlug(path.slice('/blog/'.length));
    if (post) {
      return <BlogPostPage post={post} />;
    }
  }

  return <NotFoundPage />;
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentPath = normalizePath(window.location.pathname);
    const meta = getPageMeta(currentPath);
    syncClientHead(meta.path);
    trackPageView(meta.path, meta.title);
    const service = getServiceBySlug(meta.path);
    if (service) {
      trackServiceView(service.title, service.slug);
    }
  }, []);

  return (
    <RouterProvider initialPath={initialPath}>
      <Layout>
        <PageContent />
      </Layout>
    </RouterProvider>
  );
}
