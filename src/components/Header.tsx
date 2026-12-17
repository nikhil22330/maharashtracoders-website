import { useEffect, useId, useRef, useState } from 'react';
import { SERVICES } from '../data/services';
import { BRAND, PRIMARY_NAV } from '../data/site';
import { useRouter } from '../lib/router';
import { withBasePath } from '../lib/router';
import { AppLink } from './AppLink';

export function Header() {
  const { path } = useRouter();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const servicesMenuId = useId();
  const mobileDrawerId = useId();

  const isServiceActive = SERVICES.some((service) => service.slug === path);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    };

    const onPointerDown = (event: MouseEvent | PointerEvent) => {
      if (
        servicesOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [servicesOpen, mobileOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <AppLink
          href="/"
          className="brand-wordmark"
          aria-label={`${BRAND.name} Home`}
        >
          <span className="brand-mark-frame">
            <img
              src={withBasePath(BRAND.logoPath)}
              alt=""
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              decoding="async"
              className="brand-mark"
            />
          </span>
          <span>{BRAND.name}</span>
        </AppLink>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {PRIMARY_NAV.slice(0, 2).map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  className="nav-link"
                  aria-current={path === item.href ? 'page' : undefined}
                >
                  {item.label}
                </AppLink>
              </li>
            ))}

            <li className="nav-dropdown-wrap" ref={dropdownRef}>
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={servicesOpen}
                aria-controls={servicesMenuId}
                aria-current={isServiceActive ? 'true' : undefined}
                onClick={() => setServicesOpen((open) => !open)}
              >
                <span>Services</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="nav-trigger-chevron"
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {servicesOpen && (
                <ul id={servicesMenuId} className="nav-dropdown">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <AppLink
                        href={service.slug}
                        className="nav-dropdown-link"
                        aria-current={path === service.slug ? 'page' : undefined}
                        onNavigate={() => setServicesOpen(false)}
                      >
                        {service.navTitle}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {PRIMARY_NAV.slice(2).map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  className="nav-link"
                  aria-current={
                    path === item.href ||
                    (item.href === '/blog' && path.startsWith('/blog/'))
                      ? 'page'
                      : undefined
                  }
                >
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuBtnRef}
          type="button"
          className="mobile-menu-btn"
          aria-expanded={mobileOpen}
          aria-controls={mobileDrawerId}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id={mobileDrawerId}
        className="mobile-drawer-outer"
        data-open={mobileOpen ? 'true' : 'false'}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
      >
        <div className="mobile-drawer-inner">
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            <ul className="mobile-drawer-list">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    className="mobile-drawer-link"
                    aria-current={path === item.href ? 'page' : undefined}
                    onNavigate={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>

            <p className="mobile-drawer-group-title">Services</p>
            <ul className="mobile-drawer-list">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <AppLink
                    href={service.slug}
                    className="mobile-drawer-link"
                    aria-current={path === service.slug ? 'page' : undefined}
                    onNavigate={() => setMobileOpen(false)}
                  >
                    {service.navTitle}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
