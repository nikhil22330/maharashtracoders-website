import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getServiceBySlug } from '../data/services';
import { trackPageView, trackServiceView } from './analytics';
import { getPageMeta, syncClientHead } from './seo';

interface RouterContextValue {
  path: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  search: '',
  navigate: () => {},
});

export function getBasePrefix(): string {
  const raw = import.meta.env?.BASE_URL || '/';
  if (raw === '/' || raw === '') return '';
  return raw.replace(/\/+$/, '');
}

export function normalizePath(rawPath: string): string {
  const withoutHash = rawPath.split('#')[0] || '/';
  const withoutQuery = withoutHash.split('?')[0] || '/';
  const basePrefix = getBasePrefix();
  const stripped =
    basePrefix && withoutQuery.startsWith(basePrefix)
      ? withoutQuery.slice(basePrefix.length) || '/'
      : withoutQuery;
  if (stripped === '/' || stripped === '') return '/';
  return stripped.replace(/\/+$/, '');
}

export function withBasePath(appPath: string): string {
  if (
    !appPath.startsWith('/') ||
    appPath.startsWith('//')
  ) {
    return appPath;
  }
  const basePrefix = getBasePrefix();
  if (!basePrefix) return appPath;
  if (appPath === '/') return `${basePrefix}/`;
  return `${basePrefix}${appPath}`;
}

function splitUrl(rawTo: string): {
  pathname: string;
  search: string;
  hash: string;
} {
  const hashIndex = rawTo.indexOf('#');
  const beforeHash = hashIndex === -1 ? rawTo : rawTo.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : rawTo.slice(hashIndex + 1);
  const queryIndex = beforeHash.indexOf('?');
  const rawPathname = queryIndex === -1 ? beforeHash : beforeHash.slice(0, queryIndex);
  const search = queryIndex === -1 ? '' : beforeHash.slice(queryIndex);
  return {
    pathname: normalizePath(rawPathname || '/'),
    search,
    hash,
  };
}

function scrollToElementWithRetry(targetHash: string, attempt = 0): void {
  const targetEl = document.getElementById(targetHash);
  if (targetEl) {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    return;
  }
  if (attempt < 4) {
    requestAnimationFrame(() => scrollToElementWithRetry(targetHash, attempt + 1));
  }
}

interface RouterProviderProps {
  initialPath?: string;
  children: ReactNode;
}

export function RouterProvider({ initialPath, children }: RouterProviderProps) {
  const [path, setPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  const [search, setSearch] = useState<string>(() => {
    if (initialPath) {
      const qIndex = initialPath.indexOf('?');
      return qIndex === -1 ? '' : initialPath.slice(qIndex).split('#')[0];
    }
    if (typeof window !== 'undefined') {
      return window.location.search;
    }
    return '';
  });

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const { pathname: nextPath, search: nextSearch, hash: targetHash } = splitUrl(to);
    const currentPath = normalizePath(window.location.pathname);
    const currentSearch = window.location.search;
    const currentHash = window.location.hash.replace(/^#/, '');

    if (
      nextPath !== currentPath ||
      nextSearch !== currentSearch ||
      (targetHash && currentHash !== targetHash)
    ) {
      const fullUrl = `${nextPath}${nextSearch}${targetHash ? `#${targetHash}` : ''}`;
      window.history.pushState({}, '', withBasePath(fullUrl));
      setPath(nextPath);
      setSearch(nextSearch);
      syncClientHead(nextPath);
      const meta = getPageMeta(nextPath);
      trackPageView(nextPath, meta.title);
      const service = getServiceBySlug(nextPath);
      if (service) {
        trackServiceView(service.title, service.slug);
      }
    }

    requestAnimationFrame(() => {
      if (targetHash) {
        scrollToElementWithRetry(targetHash);
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      const main = document.getElementById('main-content');
      if (main) {
        main.focus({ preventScroll: true });
      }
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setPath(nextPath);
      setSearch(window.location.search);
      syncClientHead(nextPath);
      const meta = getPageMeta(nextPath);
      trackPageView(nextPath, meta.title);
      const service = getServiceBySlug(nextPath);
      if (service) {
        trackServiceView(service.title, service.slug);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <RouterContext.Provider value={{ path, search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}
