import { motion, useReducedMotion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type TouchEvent,
} from 'react';
import {
  buildPlanWhatsAppHref,
  WEBSITE_PLANS,
  WEBSITE_PLANS_CONFIG,
} from '../data/plans';
import { trackPlanAction } from '../lib/analytics';
import { AppLink } from './AppLink';

const SWIPE_THRESHOLD_PX = 42;
const SWIPE_VELOCITY_THRESHOLD = 0.26;
const TOTAL_PLANS = WEBSITE_PLANS.length;

function computePlanCardVisual(
  index: number,
  activeIndex: number,
  virtualIndex: number,
  hoveredIndex: number | null,
  isDragging: boolean,
  isMobileWidth: boolean,
  prefersReduced: boolean,
) {
  const isActive = index === activeIndex;
  const isHovered = hoveredIndex === index && !isDragging;
  const rel = Math.max(-2.5, Math.min(2.5, index - virtualIndex));
  const absRel = Math.abs(rel);

  const rotY = prefersReduced
    ? 0
    : isHovered
      ? 0
      : Math.max(-24, Math.min(24, -rel * 16));
  const zDepth = prefersReduced
    ? 0
    : isHovered
      ? Math.max(12, 52 - absRel * 40)
      : Math.max(-115, 42 - absRel * 98);
  const liftY = prefersReduced
    ? 0
    : isHovered
      ? -14
      : Math.min(12, -10 + absRel * 12);
  const maxScale = isMobileWidth ? 1.015 : 1.03;
  const cardScale = prefersReduced
    ? 1
    : isHovered
      ? isActive
        ? maxScale + 0.01
        : 0.95
      : Math.max(0.84, maxScale - absRel * 0.13);
  const cardOpacity = prefersReduced
    ? 1
    : isHovered
      ? 1
      : Math.max(0.7, 1 - absRel * 0.15);
  const zIndex = isHovered ? 12 : 10 - Math.min(5, Math.round(absRel));

  const transform = prefersReduced
    ? 'none'
    : `perspective(1200px) translateY(${liftY.toFixed(1)}px) translateZ(${zDepth.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${cardScale.toFixed(3)})`;

  return { rotY, zDepth, cardOpacity, zIndex, transform };
}

export function PricingPlansSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [maxOffsetPx, setMaxOffsetPx] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const prefersReduced = Boolean(useReducedMotion());

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const dragOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragRafIdRef = useRef(0);
  const fxRafIdRef = useRef(0);
  const pendingFxRef = useRef<{
    card: HTMLElement;
    clientX: number;
    clientY: number;
    tierLevel: number;
  } | null>(null);
  const pendingSlideSourceRef = useRef<'arrow' | 'swipe' | 'key' | null>(null);

  const latestRef = useRef({
    activeIndex,
    hoveredIndex,
    maxOffsetPx,
    viewportWidth,
    prefersReduced,
  });
  latestRef.current = {
    activeIndex,
    hoveredIndex,
    maxOffsetPx,
    viewportWidth,
    prefersReduced,
  };

  const touchStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTime: number;
    axis: 'x' | 'y' | null;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    axis: null,
  });
  const pointerDragRef = useRef<{
    active: boolean;
    startX: number;
    startTime: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startTime: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);

  const flushCardInteractiveFx = useCallback(() => {
    fxRafIdRef.current = 0;
    const fx = pendingFxRef.current;
    if (!fx || latestRef.current.prefersReduced || fx.tierLevel < 4) return;
    const rect = fx.card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = Math.max(0, Math.min(100, ((fx.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((fx.clientY - rect.top) / rect.height) * 100));
    fx.card.style.setProperty('--card-px', `${px.toFixed(1)}%`);
    fx.card.style.setProperty('--card-py', `${py.toFixed(1)}%`);
    if (fx.tierLevel === 5) {
      const rx = ((py - 50) / 50) * -4.5;
      const ry = ((px - 50) / 50) * 5.5;
      fx.card.style.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
      fx.card.style.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
      fx.card.classList.add('is-touch-reactive');
    }
  }, []);

  const scheduleCardInteractiveFx = useCallback(
    (card: HTMLElement, clientX: number, clientY: number, tierLevel: number) => {
      if (latestRef.current.prefersReduced || tierLevel < 4) return;
      pendingFxRef.current = { card, clientX, clientY, tierLevel };
      if (fxRafIdRef.current === 0 && typeof window !== 'undefined') {
        fxRafIdRef.current = window.requestAnimationFrame(flushCardInteractiveFx);
      }
    },
    [flushCardInteractiveFx],
  );

  const resetCardInteractiveFx = useCallback((card: HTMLElement) => {
    if (pendingFxRef.current?.card === card) {
      pendingFxRef.current = null;
      if (fxRafIdRef.current !== 0 && typeof window !== 'undefined') {
        window.cancelAnimationFrame(fxRafIdRef.current);
        fxRafIdRef.current = 0;
      }
    }
    card.style.setProperty('--card-px', '50%');
    card.style.setProperty('--card-py', '35%');
    card.style.setProperty('--card-rx', '0deg');
    card.style.setProperty('--card-ry', '0deg');
    card.classList.remove('is-touch-reactive');
  }, []);

  const applyDomVisuals = useCallback((dragPx: number, dragging: boolean) => {
    const {
      activeIndex: curActive,
      hoveredIndex: curHover,
      maxOffsetPx: curMax,
      viewportWidth: curVp,
      prefersReduced: curReduced,
    } = latestRef.current;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!track) return;

    viewport?.classList.toggle('is-dragging', dragging);

    const stepRatio = TOTAL_PLANS > 1 ? curActive / (TOTAL_PLANS - 1) : 0;
    const baseTranslatePx = -(curMax * stepRatio);
    const effectiveTranslatePx = baseTranslatePx + dragPx;

    track.style.transition =
      curReduced || dragging
        ? 'none'
        : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)';
    track.style.transform = `translate3d(${effectiveTranslatePx.toFixed(1)}px, 0, 0)`;

    const isMobile = curVp > 0 && curVp < 768;
    const approxCardSpan =
      curVp > 0
        ? curVp < 704
          ? curVp
          : curVp < 992
            ? curVp / 2
            : curVp / 3
        : 360;
    const virtualIndex = curActive - dragPx / Math.max(200, approxCardSpan);

    for (let index = 0; index < TOTAL_PLANS; index += 1) {
      const slot = slotRefs.current[index];
      const card = cardRefs.current[index];
      if (!slot || !card) continue;

      const visual = computePlanCardVisual(
        index,
        curActive,
        virtualIndex,
        curHover,
        dragging,
        isMobile,
        curReduced,
      );

      slot.style.zIndex = String(visual.zIndex);
      card.classList.toggle('is-dragging', dragging);
      card.dataset.slideRot = visual.rotY.toFixed(1);
      card.dataset.slideZ = visual.zDepth.toFixed(1);
      card.style.transition =
        curReduced || dragging
          ? 'none'
          : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, border-color 180ms ease';
      card.style.transform = visual.transform;
      card.style.opacity = String(visual.cardOpacity);
    }
  }, []);

  const scheduleDragVisuals = useCallback(() => {
    if (dragRafIdRef.current !== 0 || typeof window === 'undefined') return;
    dragRafIdRef.current = window.requestAnimationFrame(() => {
      dragRafIdRef.current = 0;
      applyDomVisuals(dragOffsetRef.current, isDraggingRef.current);
    });
  }, [applyDomVisuals]);

  const flushEndDrag = useCallback(() => {
    if (dragRafIdRef.current !== 0 && typeof window !== 'undefined') {
      window.cancelAnimationFrame(dragRafIdRef.current);
      dragRafIdRef.current = 0;
    }
    dragOffsetRef.current = 0;
    isDraggingRef.current = false;
    applyDomVisuals(0, false);
  }, [applyDomVisuals]);

  const measureLayout = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const styles = window.getComputedStyle(viewport);
    const padX =
      parseFloat(styles.paddingLeft || '0') +
      parseFloat(styles.paddingRight || '0');
    const contentWidth = Math.max(0, viewport.clientWidth - padX);
    const nextMax = Math.max(0, track.scrollWidth - contentWidth);
    setViewportWidth(contentWidth);
    setMaxOffsetPx(nextMax);
  }, []);

  useEffect(() => {
    measureLayout();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureLayout);
      return () => {
        window.removeEventListener('resize', measureLayout);
        if (dragRafIdRef.current !== 0) {
          window.cancelAnimationFrame(dragRafIdRef.current);
        }
      };
    }
    const observer = new ResizeObserver(() => measureLayout());
    observer.observe(viewport);
    observer.observe(track);
    return () => {
      observer.disconnect();
      if (dragRafIdRef.current !== 0) {
        window.cancelAnimationFrame(dragRafIdRef.current);
      }
      if (fxRafIdRef.current !== 0) {
        window.cancelAnimationFrame(fxRafIdRef.current);
      }
    };
  }, [measureLayout]);

  useEffect(() => {
    applyDomVisuals(dragOffsetRef.current, isDraggingRef.current);
  }, [activeIndex, hoveredIndex, maxOffsetPx, viewportWidth, prefersReduced, applyDomVisuals]);

  useEffect(() => {
    const source = pendingSlideSourceRef.current;
    if (!source) return;
    pendingSlideSourceRef.current = null;
    trackPlanAction(WEBSITE_PLANS[activeIndex].name, 'slide');
  }, [activeIndex]);

  const goToPlan = useCallback(
    (index: number, source: 'arrow' | 'dot' | 'swipe' | 'key' = 'dot') => {
      const clamped = Math.max(0, Math.min(TOTAL_PLANS - 1, index));
      pendingSlideSourceRef.current = source === 'dot' ? null : source;
      setActiveIndex(clamped);
    },
    [],
  );

  const stepPlan = useCallback(
    (delta: number, source: 'arrow' | 'swipe' | 'key' = 'arrow') => {
      setActiveIndex((prev) => {
        const clamped = Math.max(0, Math.min(TOTAL_PLANS - 1, prev + delta));
        if (clamped !== prev) {
          pendingSlideSourceRef.current = source;
        }
        return clamped;
      });
    },
    [],
  );

  const clampDragDelta = useCallback(
    (rawDelta: number) => {
      const atStart = activeIndex === 0 && rawDelta > 0;
      const atEnd = activeIndex === TOTAL_PLANS - 1 && rawDelta < 0;
      if (atStart || atEnd) {
        return rawDelta * 0.28;
      }
      return rawDelta;
    },
    [activeIndex],
  );

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStateRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      axis: null,
    };
    suppressClickRef.current = false;
  };

  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    const state = touchStateRef.current;
    if (!touch || !state.active) return;

    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (state.axis === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      state.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (state.axis === 'x') {
        isDraggingRef.current = true;
      }
    }

    if (state.axis !== 'x') return;

    if (Math.abs(dx) > 10) {
      suppressClickRef.current = true;
    }
    dragOffsetRef.current = clampDragDelta(dx);
    scheduleDragVisuals();
  };

  const finishTouchSwipe = (deltaX: number) => {
    const state = touchStateRef.current;
    if (!state.active) return;
    const wasHorizontal = state.axis === 'x';
    const elapsedMs = Math.max(1, Date.now() - state.startTime);
    touchStateRef.current.active = false;
    touchStateRef.current.axis = null;
    flushEndDrag();

    if (!wasHorizontal) return;

    const velocity = Math.abs(deltaX) / elapsedMs;
    const passed =
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX ||
      (Math.abs(deltaX) >= 18 && velocity >= SWIPE_VELOCITY_THRESHOLD);

    if (!passed) return;

    if (deltaX < 0) {
      stepPlan(1, 'swipe');
    } else if (deltaX > 0) {
      stepPlan(-1, 'swipe');
    }
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    const deltaX = touch ? touch.clientX - touchStateRef.current.startX : 0;
    finishTouchSwipe(deltaX);
  };

  const onTouchCancel = () => {
    touchStateRef.current.active = false;
    touchStateRef.current.axis = null;
    flushEndDrag();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const targetEl = event.target as HTMLElement | null;
    if (targetEl?.closest('a, button, input, select, textarea')) return;

    pointerDragRef.current = {
      active: true,
      startX: event.clientX,
      startTime: Date.now(),
      moved: false,
    };
    suppressClickRef.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !pointerDragRef.current.active) return;
    const dx = event.clientX - pointerDragRef.current.startX;
    if (Math.abs(dx) > 6) {
      pointerDragRef.current.moved = true;
      suppressClickRef.current = true;
      isDraggingRef.current = true;
    }
    if (pointerDragRef.current.moved) {
      dragOffsetRef.current = clampDragDelta(dx);
      scheduleDragVisuals();
    }
  };

  const finishPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !pointerDragRef.current.active) return;
    const dx = event.clientX - pointerDragRef.current.startX;
    const moved = pointerDragRef.current.moved;
    const elapsedMs = Math.max(1, Date.now() - pointerDragRef.current.startTime);
    pointerDragRef.current.active = false;
    pointerDragRef.current.moved = false;
    flushEndDrag();

    if (!moved) return;
    const velocity = Math.abs(dx) / elapsedMs;
    const passed =
      Math.abs(dx) >= SWIPE_THRESHOLD_PX ||
      (Math.abs(dx) >= 18 && velocity >= SWIPE_VELOCITY_THRESHOLD);

    if (passed && dx < 0) {
      stepPlan(1, 'swipe');
    } else if (passed && dx > 0) {
      stepPlan(-1, 'swipe');
    }
  };

  const onSliderClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  const onSectionKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const targetTag = (event.target as HTMLElement | null)?.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') {
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepPlan(1, 'key');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepPlan(-1, 'key');
    }
  };

  const activePlan = WEBSITE_PLANS[activeIndex];
  const isMobileWidth = viewportWidth > 0 && viewportWidth < 768;
  const stepRatio = TOTAL_PLANS > 1 ? activeIndex / (TOTAL_PLANS - 1) : 0;
  const baseTranslatePx = -(maxOffsetPx * stepRatio);

  return (
    <section
      id="pricing"
      className="section pricing-section"
      aria-roledescription="carousel"
      aria-label="Website Development Pricing Plans"
    >
      <div className="container">
        <div className="pricing-header-row gsap-section-header">
          <div className="section-header section-header--compact">
            <span className="eyebrow-pill">
              Website Development Packages · INR
            </span>
            <h2 className="section-title">
              {WEBSITE_PLANS_CONFIG.sectionTitle}
            </h2>
            <p className="section-lead">
              {WEBSITE_PLANS_CONFIG.sectionLead}
            </p>
          </div>

          <div
            className="pricing-nav-controls"
            role="group"
            aria-label="Pricing slider navigation"
          >
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              className="slider-arrow-btn"
              aria-label="Previous pricing plan"
              disabled={activeIndex === 0}
              onClick={() => stepPlan(-1, 'arrow')}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Prev</span>
            </motion.button>

            <span className="slider-status-pill" aria-live="polite">
              <strong>{activeIndex + 1}</strong> / {TOTAL_PLANS} ·{' '}
              <span>{activePlan.name}</span>
            </span>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              className="slider-arrow-btn"
              aria-label="Next pricing plan"
              disabled={activeIndex === TOTAL_PLANS - 1}
              onClick={() => stepPlan(1, 'arrow')}
            >
              <span>Next</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>
        </div>

        <div className="gsap-pricing-stage">
          <div
            ref={viewportRef}
            className="pricing-viewport"
            tabIndex={0}
            aria-label="Swipe or use arrow keys to browse website development plans"
            onKeyDown={onSectionKeyDown}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onTouchCancel={onTouchCancel}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            onClickCapture={onSliderClickCapture}
          >
            <div
              ref={trackRef}
              className="pricing-track"
              style={
                {
                  transform: `translate3d(${baseTranslatePx.toFixed(1)}px, 0, 0)`,
                  transition: prefersReduced
                    ? 'none'
                    : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                } as CSSProperties
              }
            >
              {WEBSITE_PLANS.map((plan, index) => {
                const isActive = index === activeIndex;
                const visual = computePlanCardVisual(
                  index,
                  activeIndex,
                  activeIndex,
                  hoveredIndex,
                  false,
                  isMobileWidth,
                  prefersReduced,
                );

                return (
                  <div
                    key={plan.id}
                    ref={(el) => {
                      slotRefs.current[index] = el;
                    }}
                    className="pricing-slide-slot"
                    style={{ zIndex: visual.zIndex }}
                  >
                    <article
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      data-plan-id={plan.id}
                      data-plan-tier={plan.tierLevel}
                      data-slide-rot={visual.rotY.toFixed(1)}
                      data-slide-z={visual.zDepth.toFixed(1)}
                      style={
                        {
                          transform: visual.transform,
                          opacity: visual.cardOpacity,
                          '--card-px': '50%',
                          '--card-py': '35%',
                          '--card-rx': '0deg',
                          '--card-ry': '0deg',
                          transition: prefersReduced
                            ? 'none'
                            : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, border-color 180ms ease',
                        } as CSSProperties
                      }
                      className={`pricing-card pricing-card--tier-${plan.tierLevel}${isActive ? ' is-active' : ''}${
                        plan.highlighted ? ' is-highlighted' : ''
                      }`}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={(event) => {
                        setHoveredIndex((prev) => (prev === index ? null : prev));
                        if (plan.tierLevel >= 4) {
                          resetCardInteractiveFx(event.currentTarget);
                        }
                      }}
                      onPointerMove={(event) => {
                        if (
                          plan.tierLevel >= 4 &&
                          event.pointerType !== 'touch' &&
                          !isDraggingRef.current
                        ) {
                          scheduleCardInteractiveFx(
                            event.currentTarget,
                            event.clientX,
                            event.clientY,
                            plan.tierLevel,
                          );
                        }
                      }}
                      onTouchStart={(event) => {
                        const touch = event.touches[0];
                        if (touch && plan.tierLevel >= 4) {
                          scheduleCardInteractiveFx(
                            event.currentTarget,
                            touch.clientX,
                            touch.clientY,
                            plan.tierLevel,
                          );
                        }
                      }}
                      onTouchMove={(event) => {
                        if (isDraggingRef.current || touchStateRef.current.axis === 'x') {
                          return;
                        }
                        const touch = event.touches[0];
                        if (touch && plan.tierLevel >= 4) {
                          scheduleCardInteractiveFx(
                            event.currentTarget,
                            touch.clientX,
                            touch.clientY,
                            plan.tierLevel,
                          );
                        }
                      }}
                      onTouchEnd={(event) => {
                        if (plan.tierLevel >= 4) {
                          resetCardInteractiveFx(event.currentTarget);
                        }
                      }}
                      onTouchCancel={(event) => {
                        if (plan.tierLevel >= 4) {
                          resetCardInteractiveFx(event.currentTarget);
                        }
                      }}
                      onClick={(event) => {
                        const target = event.target as HTMLElement | null;
                        if (!target?.closest('a, button')) {
                          setActiveIndex(index);
                        }
                      }}
                    >
                      <div className="pricing-card-head">
                        <div className="pricing-card-top">
                          <span className="pricing-tier">
                            {plan.tierNumber} · {plan.name}
                          </span>
                          {plan.tierLevel === 5 ? (
                            <span className="pricing-badge pricing-badge--3d">
                              <span className="tier-3d-cube" aria-hidden="true" />
                              <span>{plan.badge}</span>
                            </span>
                          ) : plan.badge ? (
                            <span className="pricing-badge">{plan.badge}</span>
                          ) : plan.tierLevel === 2 ? (
                            <span className="pricing-style-tag pricing-style-tag--animated">
                              <span className="tier-live-dot" aria-hidden="true" />
                              <span>{plan.styleTag}</span>
                            </span>
                          ) : (
                            <span className="pricing-configurable-tag">
                              {plan.styleTag}
                            </span>
                          )}
                        </div>

                        <div className="pricing-amount-row">
                          <p className="pricing-price">{plan.priceDisplay}</p>
                          <span className="pricing-billing">{plan.billingNote}</span>
                        </div>

                        <p className="pricing-summary">{plan.summary}</p>
                        <p className="pricing-scope-pill">{plan.scopeNote}</p>
                      </div>

                      <ul
                        className="pricing-features"
                        aria-label={`${plan.name} plan features`}
                      >
                        {plan.features.map((feature) => (
                          <li key={feature} className="pricing-feature-item">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              aria-hidden="true"
                              className="pricing-check-icon"
                            >
                              <path
                                d="M3.5 8.5L6.5 11.5L12.5 5"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pricing-card-actions">
                        <AppLink
                          href={`/contact?plan=${plan.id}`}
                          className={`btn${plan.highlighted ? ' btn--plan-primary' : ''}`}
                          onNavigate={() => trackPlanAction(plan.name, 'get_started')}
                        >
                          Get Started
                        </AppLink>
                        <a
                          href={buildPlanWhatsAppHref(plan)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--quiet"
                          onClick={() => trackPlanAction(plan.name, 'whatsapp')}
                        >
                          WhatsApp Enquiry
                        </a>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pricing-bottom-bar">
          <div
            className="pricing-dots"
            role="tablist"
            aria-label="Choose a website development pricing plan"
          >
            {WEBSITE_PLANS.map((plan, index) => (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-current={activeIndex === index ? 'true' : undefined}
                aria-label={`View ${plan.name} plan (${plan.priceDisplay})`}
                className="pricing-dot-btn"
                onClick={() => goToPlan(index, 'dot')}
              >
                <span className="pricing-dot-pill" aria-hidden="true" />
              </button>
            ))}
          </div>

          <p className="pricing-disclaimer">
            {WEBSITE_PLANS_CONFIG.scopeDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
