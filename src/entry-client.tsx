import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { normalizePath } from './lib/router';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const ssrRoute = container.dataset.ssrRoute;
const currentRoute = normalizePath(window.location.pathname);

if (
  ssrRoute &&
  ssrRoute === currentRoute &&
  container.hasChildNodes() &&
  !container.innerHTML.includes('<!--app-html-->')
) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
