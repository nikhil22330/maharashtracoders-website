import {
  Component,
  useEffect,
  useState,
  type ComponentType,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import type { HeroPointerRef } from './Hero3DScene';

interface Hero3DBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface Hero3DBoundaryState {
  hasError: boolean;
}

class Hero3DBoundary extends Component<
  Hero3DBoundaryProps,
  Hero3DBoundaryState
> {
  state: Hero3DBoundaryState = { hasError: false };

  static getDerivedStateFromError(): Hero3DBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface Hero3DStageProps {
  pointerRef: MutableRefObject<HeroPointerRef>;
}

function CssFallbackStage() {
  return (
    <div className="hero-depth-stage" aria-hidden="true">
      <svg
        viewBox="0 0 1200 720"
        className="hero-depth-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="none" stroke="currentColor" strokeOpacity="0.08">
          <circle cx="880" cy="340" r="240" strokeWidth="1" />
          <circle
            cx="880"
            cy="340"
            r="340"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <ellipse
            cx="880"
            cy="340"
            rx="430"
            ry="165"
            transform="rotate(-14 880 340)"
            strokeWidth="1"
          />
          <line x1="80" y1="140" x2="1120" y2="140" strokeWidth="1" />
          <line x1="80" y1="580" x2="1120" y2="580" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

export function Hero3DStage({ pointerRef }: Hero3DStageProps) {
  const [SceneComponent, setSceneComponent] = useState<ComponentType<{
    pointerRef: MutableRefObject<HeroPointerRef>;
    compactLayout: boolean;
  }> | null>(null);
  const [compactLayout, setCompactLayout] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      return;
    }

    let hasWebGl = false;
    try {
      const probe = document.createElement('canvas');
      hasWebGl = Boolean(
        probe.getContext('webgl2') || probe.getContext('webgl'),
      );
    } catch {
      hasWebGl = false;
    }
    if (!hasWebGl) {
      return;
    }

    let cancelled = false;
    const syncCompact = () => setCompactLayout(window.innerWidth < 896);
    syncCompact();
    window.addEventListener('resize', syncCompact, { passive: true });

    import('./Hero3DScene')
      .then((mod) => {
        if (!cancelled) {
          setSceneComponent(() => mod.default);
        }
      })
      .catch(() => {
        // Keep clean CSS fallback if WebGL chunk fails to load
      });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', syncCompact);
    };
  }, []);

  if (!SceneComponent) {
    return <CssFallbackStage />;
  }

  return (
    <div className="hero-depth-stage hero-depth-stage--webgl" aria-hidden="true">
      <Hero3DBoundary fallback={<CssFallbackStage />}>
        <SceneComponent pointerRef={pointerRef} compactLayout={compactLayout} />
      </Hero3DBoundary>
    </div>
  );
}
