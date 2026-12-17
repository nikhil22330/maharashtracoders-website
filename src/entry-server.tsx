import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getSiteConfig } from './data/site';
import { ALL_INDEXABLE_ROUTES, buildLlmsTxt, renderHeadTags } from './lib/seo';

export function renderRoute(routePath: string): {
  head: string;
  html: string;
} {
  const html = renderToString(
    <StrictMode>
      <App initialPath={routePath} />
    </StrictMode>,
  );
  const head = renderHeadTags(routePath);
  return { head, html };
}

export { ALL_INDEXABLE_ROUTES, buildLlmsTxt, getSiteConfig };
