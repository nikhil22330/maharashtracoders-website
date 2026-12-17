import { useReducedMotion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { SERVICES, type ServiceItem } from '../data/services';
import { BRAND } from '../data/site';
import { AppLink } from './AppLink';
import { TiltSurface } from './TiltSurface';

interface ServiceFilterTab {
  id: 'all' | 'web' | 'brand';
  label: string;
  filter: (service: ServiceItem) => boolean;
}

const SERVICE_TABS: readonly ServiceFilterTab[] = [
  {
    id: 'all',
    label: `All (${SERVICES.length})`,
    filter: () => true,
  },
  {
    id: 'web',
    label: 'Web, Weddings & SEO',
    filter: (s) =>
      s.id === 'website-development' ||
      s.id === 'wedding-websites' ||
      s.id === 'ecommerce-development' ||
      s.id === 'seo-services',
  },
  {
    id: 'brand',
    label: 'Design, Apps & AI',
    filter: (s) =>
      s.id === 'logo-design' ||
      s.id === 'graphic-design' ||
      s.id === 'app-development' ||
      s.id === 'ai-automation',
  },
];

function computeServiceSlotVisual(
  index: number,
  virtualSlide: number,
  isMobileRail: boolean,
  prefersReduced: boolean,
) {
  if (!isMobileRail || prefersReduced) {
    return {
      rotY: 0,
      opacity: 1,
      transform: undefined as string | undefined,
    };
  }
  const rel = Math.max(-2, Math.min(2, index - virtualSlide));
  const absRel = Math.abs(rel);
  const rotY = Math.max(-22, Math.min(22, -rel * 15));
  const svcZ = Math.max(-96, 32 - absRel * 78);
  const svcScale = Math.max(0.86, 1.02 - absRel * 0.11);
  const opacity = Math.max(0.74, 1 - absRel * 0.14);
  const transform = `perspective(1100px) translateZ(${svcZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${svcScale.toFixed(3)})`;
  return { rotY, opacity, transform };
}

export function ServicesShowcase() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobileRail, setIsMobileRail] = useState(false);
  const prefersReduced = Boolean(useReducedMotion());

  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const virtualSlideRef = useRef(0);
  const scrollRafRef = useRef(0);

  const baseId = useId();
  const activeTab = SERVICE_TABS[activeTabIndex];
  const visibleServices = SERVICES.filter(activeTab.filter);

  const latestRef = useRef({
    isMobileRail,
    prefersReduced,
    count: visibleServices.length,
  });
  latestRef.current = {
    isMobileRail,
    prefersReduced,
    count: visibleServices.length,
  };

  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    dragging: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const applyServiceRailVisuals = useCallback((slidePos: number) => {
    const { isMobileRail: mobile, prefersReduced: reduced, count } = latestRef.current;
    for (let index = 0; index < count; index += 1) {
      const slot = slotRefs.current[index];
      if (!slot) continue;
      const visual = computeServiceSlotVisual(index, slidePos, mobile, reduced);
      slot.dataset.svcRot = visual.rotY.toFixed(1);
      if (!visual.transform) {
        slot.style.transform = '';
        slot.style.opacity = '';
        slot.style.transition = '';
      } else {
        slot.style.transition = 'none';
        slot.style.transform = visual.transform;
        slot.style.opacity = String(visual.opacity);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => setIsMobileRail(window.innerWidth <= 768);
    sync();
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      window.removeEventListener('resize', sync);
      if (scrollRafRef.current !== 0) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    applyServiceRailVisuals(virtualSlideRef.current);
  }, [activeTabIndex, isMobileRail, prefersReduced, applyServiceRailVisuals]);

  const selectTab = useCallback((index: number) => {
    setActiveTabIndex(index);
    setHasSwitchedTab(true);
    setActiveSlide(0);
    virtualSlideRef.current = 0;
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, []);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SERVICE_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SERVICE_TABS.length) % SERVICE_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SERVICE_TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const scrollToSlide = (targetIndex: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(visibleServices.length - 1, targetIndex));
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    rail.scrollTo({
      left: card.offsetLeft - rail.offsetLeft,
      behavior: 'smooth',
    });
    setActiveSlide(clamped);
    virtualSlideRef.current = clamped;
    applyServiceRailVisuals(clamped);
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail || rail.children.length === 0) return;
    const firstCard = rail.children[0] as HTMLElement;
    const stepWidth = firstCard.offsetWidth + 24;
    if (stepWidth <= 0) return;
    const rawSlide = Math.max(
      0,
      Math.min(visibleServices.length - 1, rail.scrollLeft / stepWidth),
    );
    virtualSlideRef.current = rawSlide;
    const nextIndex = Math.round(rawSlide);
    setActiveSlide((prev) => (prev === nextIndex ? prev : nextIndex));

    if (scrollRafRef.current === 0 && typeof window !== 'undefined') {
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = 0;
        applyServiceRailVisuals(virtualSlideRef.current);
      });
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !railRef.current) return;
    if (railRef.current.scrollWidth <= railRef.current.clientWidth) return;
    dragState.current = {
      dragging: true,
      startX: event.clientX,
      startScrollLeft: railRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging || !railRef.current) return;
    const delta = event.clientX - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true;
    }
    railRef.current.scrollLeft = dragState.current.startScrollLeft - delta;
  };

  const handlePointerEnd = () => {
    dragState.current.dragging = false;
  };

  const handleCardClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section id="services" className="section section--well">
      <div className="container">
        <div className="section-header gsap-section-header">
          <h2 className="section-title">Digital Services</h2>
          <p className="section-lead">
            Eight focused digital services from {BRAND.name} for businesses,
            celebrations, and growing brands in Chhatrapati Sambhajinagar,
            Aurangabad, and across Maharashtra.
          </p>
        </div>

        <div className="services-controls">
          <div
            className="sliding-tabs"
            role="tablist"
            aria-label="Filter digital services"
          >
            <span
              className="sliding-tabs-indicator"
              aria-hidden="true"
              style={{ transform: `translateX(${activeTabIndex * 100}%)` }}
            />
            {SERVICE_TABS.map((tab, index) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTabIndex === index}
                aria-controls={`${baseId}-panel`}
                tabIndex={activeTabIndex === index ? 0 : -1}
                className="sliding-tab-btn"
                onClick={() => selectTab(index)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="services-rail-controls" aria-label="Slide services">
            <button
              type="button"
              className="rail-step-btn"
              aria-label="Previous service card"
              disabled={activeSlide === 0}
              onClick={() => scrollToSlide(activeSlide - 1)}
            >
              Prev
            </button>
            <span className="rail-counter" aria-live="polite">
              {activeSlide + 1} / {visibleServices.length}
            </span>
            <button
              type="button"
              className="rail-step-btn"
              aria-label="Next service card"
              disabled={activeSlide >= visibleServices.length - 1}
              onClick={() => scrollToSlide(activeSlide + 1)}
            >
              Next
            </button>
          </div>
        </div>

        <div
          id={`${baseId}-panel`}
          key={activeTab.id}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          className={hasSwitchedTab ? 'services-panel-animate' : undefined}
        >
          <div
            ref={railRef}
            className="services-grid"
            onScroll={handleRailScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onClickCapture={handleCardClickCapture}
          >
            {visibleServices.map((service, index) => {
              const initialVisual = computeServiceSlotVisual(
                index,
                0,
                isMobileRail,
                prefersReduced,
              );

              return (
                <div
                  key={service.id}
                  className="service-slide-wrap gsap-service-card"
                >
                  <div
                    ref={(el) => {
                      slotRefs.current[index] = el;
                    }}
                    className="service-slide-slot"
                    data-svc-rot={initialVisual.rotY.toFixed(1)}
                    style={
                      !initialVisual.transform
                        ? undefined
                        : {
                            transform: initialVisual.transform,
                            opacity: initialVisual.opacity,
                          }
                    }
                  >
                    <TiltSurface
                      className="tilt-surface--fill"
                      maxTilt={6}
                      hoverScale={1.018}
                    >
                      <AppLink
                        href={service.slug}
                        className="service-card"
                      >
                        <div>
                          <h3 className="service-card-title">{service.title}</h3>
                          <p className="service-card-desc">{service.shortSummary}</p>
                        </div>
                        <span className="service-card-action">
                          Explore {service.navTitle}
                        </span>
                      </AppLink>
                    </TiltSurface>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="services-dots" aria-label="Service slide indicators">
            {visibleServices.map((service, index) => (
              <button
                key={service.id}
                type="button"
                className="services-dot"
                aria-label={`Show ${service.title}`}
                aria-current={activeSlide === index ? 'true' : undefined}
                onClick={() => scrollToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
