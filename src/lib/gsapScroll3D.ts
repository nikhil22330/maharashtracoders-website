export function initGsapScroll3D(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let disposed = false;
  let cleanupContext: (() => void) | null = null;

  Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    .then(([gsapModule, scrollTriggerModule]) => {
      if (disposed) return;

      const gsap = gsapModule.gsap || gsapModule.default;
      const ScrollTrigger =
        scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;

      if (!gsap || !ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.ticker.lagSmoothing(500, 33);

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let floatObserver: IntersectionObserver | null = null;
        const floatTweens = new Map<Element, { play: () => void; pause: () => void }>();

        const ctx = gsap.context(() => {
          const heroSec = document.querySelector<HTMLElement>('.hero-section');
          const heroCopy = document.querySelector<HTMLElement>('.hero-copy-3d');
          const heroPhoto = document.querySelector<HTMLElement>('.hero-photo-3d');

          if (heroSec && heroCopy) {
            gsap.to(heroCopy, {
              y: -40,
              rotateX: 8,
              scale: 0.965,
              transformPerspective: 1100,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSec,
                start: 'top 72px',
                end: 'bottom top',
                scrub: 0.2,
              },
            });
          }

          const overviewSec = document.querySelector<HTMLElement>('#studio-overview');
          if (overviewSec && heroPhoto) {
            gsap.fromTo(
              heroPhoto,
              {
                y: 38,
                rotateX: 10,
                rotateY: -6,
                scale: 0.94,
                transformPerspective: 1100,
                force3D: true,
              },
              {
                y: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                transformPerspective: 1100,
                force3D: true,
                ease: 'none',
                scrollTrigger: {
                  trigger: overviewSec,
                  start: 'top 98%',
                  end: 'top 64%',
                  scrub: 0.2,
                },
              },
            );
          }

          const photoFloatEl = document.querySelector<HTMLElement>('.hero-photo-float');
          if (photoFloatEl) {
            const tween = gsap.to(photoFloatEl, {
              y: -10,
              rotateZ: 0.5,
              duration: 2.8,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              paused: true,
              force3D: true,
            });
            floatTweens.set(photoFloatEl, tween);
          }

          const countFloatEl = document.querySelector<HTMLElement>('.portfolio-count-float');
          if (countFloatEl) {
            const tween = gsap.to(countFloatEl, {
              y: -8,
              rotateX: 2.2,
              transformPerspective: 900,
              duration: 2.5,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              paused: true,
              force3D: true,
            });
            floatTweens.set(countFloatEl, tween);
          }

          gsap.utils
            .toArray<HTMLElement>('.gsap-section-header')
            .forEach((headerEl) => {
              gsap.fromTo(
                headerEl,
                {
                  y: 28,
                  rotateX: 11,
                  scale: 0.96,
                  transformPerspective: 1100,
                  force3D: true,
                },
                {
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  transformPerspective: 1100,
                  force3D: true,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: headerEl,
                    start: 'top 98%',
                    end: 'top 72%',
                    scrub: 0.2,
                  },
                },
              );
            });

          const serviceGrid = document.querySelector<HTMLElement>('#services .services-grid');
          const serviceCards = gsap.utils.toArray<HTMLElement>('.gsap-service-card');
          if (serviceGrid && serviceCards.length > 0) {
            const isMobileRail = window.innerWidth <= 767;
            if (isMobileRail) {
              gsap.fromTo(
                serviceCards,
                {
                  y: 34,
                  rotateX: 12,
                  scale: 0.94,
                  transformPerspective: 1100,
                  force3D: true,
                },
                {
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  transformPerspective: 1100,
                  force3D: true,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: serviceGrid,
                    start: 'top 96%',
                    end: 'top 66%',
                    scrub: 0.2,
                  },
                },
              );
            } else {
              for (let i = 0; i < serviceCards.length; i += 2) {
                const rowCards = serviceCards.slice(i, i + 2);
                gsap.fromTo(
                  rowCards,
                  {
                    y: 40,
                    rotateX: 14,
                    rotateY: (idx: number) => (idx % 2 === 0 ? -5 : 5),
                    scale: 0.93,
                    transformPerspective: 1100,
                    force3D: true,
                  },
                  {
                    y: 0,
                    rotateX: 0,
                    rotateY: 0,
                    scale: 1,
                    transformPerspective: 1100,
                    force3D: true,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: rowCards[0],
                      start: 'top 98%',
                      end: 'top 74%',
                      scrub: 0.2,
                    },
                  },
                );
              }
            }
          }

          const pricingStage = document.querySelector<HTMLElement>('.gsap-pricing-stage');
          if (pricingStage) {
            gsap.fromTo(
              pricingStage,
              {
                y: 36,
                rotateX: 10,
                scale: 0.95,
                transformPerspective: 1300,
                force3D: true,
              },
              {
                y: 0,
                rotateX: 0,
                scale: 1,
                transformPerspective: 1300,
                force3D: true,
                ease: 'none',
                scrollTrigger: {
                  trigger: pricingStage,
                  start: 'top 98%',
                  end: 'top 72%',
                  scrub: 0.2,
                },
              },
            );
          }

          const portfolioCards = gsap.utils.toArray<HTMLElement>('.gsap-portfolio-card');
          if (portfolioCards.length > 0) {
            const portfolioGroup =
              portfolioCards[0].closest<HTMLElement>('.portfolio-list') ?? portfolioCards[0];
            gsap.fromTo(
              portfolioCards,
              {
                y: (idx: number) => 42 + idx * 6,
                rotateX: 16,
                rotateY: (idx: number) => (idx === 0 ? 7 : idx === 2 ? -7 : 0),
                scale: 0.92,
                transformPerspective: 1100,
                force3D: true,
              },
              {
                y: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                transformPerspective: 1100,
                force3D: true,
                stagger: 0.08,
                ease: 'none',
                scrollTrigger: {
                  trigger: portfolioGroup,
                  start: 'top 98%',
                  end: 'top 64%',
                  scrub: 0.2,
                },
              },
            );
          }

          const aboutPanel = document.querySelector<HTMLElement>('.gsap-about-panel');
          if (aboutPanel) {
            gsap.fromTo(
              aboutPanel,
              {
                y: 34,
                rotateX: 10,
                scale: 0.955,
                transformPerspective: 1100,
                force3D: true,
              },
              {
                y: 0,
                rotateX: 0,
                scale: 1,
                transformPerspective: 1100,
                force3D: true,
                ease: 'none',
                scrollTrigger: {
                  trigger: aboutPanel,
                  start: 'top 98%',
                  end: 'top 74%',
                  scrub: 0.2,
                },
              },
            );
          }
        });

        const handleVisibility = () => {
          const hidden = document.hidden;
          floatTweens.forEach((tween, el) => {
            if (hidden) {
              tween.pause();
            } else {
              const rect = el.getBoundingClientRect();
              if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
                tween.play();
              }
            }
          });
        };

        if (floatTweens.size > 0) {
          if (typeof IntersectionObserver !== 'undefined') {
            floatObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  const tween = floatTweens.get(entry.target);
                  if (!tween) return;
                  if (entry.isIntersecting && !document.hidden) {
                    tween.play();
                  } else {
                    tween.pause();
                  }
                });
              },
              { threshold: 0.01 },
            );
            floatTweens.forEach((_, el) => floatObserver?.observe(el));
          } else {
            floatTweens.forEach((tween) => tween.play());
          }
          document.addEventListener('visibilitychange', handleVisibility);
        }

        ScrollTrigger.refresh();

        return () => {
          document.removeEventListener('visibilitychange', handleVisibility);
          floatObserver?.disconnect();
          ctx.revert();
        };
      });

      cleanupContext = () => mm.revert();
    })
    .catch(() => {
      // Fail quietly if dynamic chunk loading is interrupted
    });

  return () => {
    disposed = true;
    cleanupContext?.();
  };
}
