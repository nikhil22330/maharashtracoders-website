import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
} from 'react';

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  hoverScale?: number;
}

export function TiltSurface({
  children,
  className = '',
  maxTilt = 4.5,
  hoverScale = 1.014,
}: TiltSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const reducedMotionRef = useRef(false);
  const rafIdRef = useRef(0);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener?.('change', sync);
    return () => {
      mq.removeEventListener?.('change', sync);
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const flushTilt = useCallback(() => {
    rafIdRef.current = 0;
    const coords = pendingCoordsRef.current;
    const el = surfaceRef.current;
    if (!coords || !el || reducedMotionRef.current) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(100, ((coords.x - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((coords.y - rect.top) / rect.height) * 100));
    const rotY = ((px - 50) / 50) * maxTilt;
    const rotX = ((py - 50) / 50) * -maxTilt;

    el.classList.add('is-tilting');
    el.style.setProperty('--pointer-x', `${px.toFixed(1)}%`);
    el.style.setProperty('--pointer-y', `${py.toFixed(1)}%`);
    el.style.setProperty('--rotate-x', `${rotX.toFixed(2)}deg`);
    el.style.setProperty('--rotate-y', `${rotY.toFixed(2)}deg`);
    el.style.setProperty('--tilt-scale', String(hoverScale));
  }, [hoverScale, maxTilt]);

  const scheduleTilt = useCallback(
    (clientX: number, clientY: number) => {
      if (reducedMotionRef.current) return;
      pendingCoordsRef.current = { x: clientX, y: clientY };
      if (rafIdRef.current === 0 && typeof window !== 'undefined') {
        rafIdRef.current = window.requestAnimationFrame(flushTilt);
      }
    },
    [flushTilt],
  );

  const resetTilt = useCallback(() => {
    touchStartRef.current = null;
    pendingCoordsRef.current = null;
    if (rafIdRef.current && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    const el = surfaceRef.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rotate-x', '0deg');
    el.style.setProperty('--rotate-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
  }, []);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    scheduleTilt(event.clientX, event.clientY);
  };

  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    resetTilt();
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    scheduleTilt(touch.clientX, touch.clientY);
  };

  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch || !touchStartRef.current) return;
    const dx = Math.abs(touch.clientX - touchStartRef.current.x);
    const dy = Math.abs(touch.clientY - touchStartRef.current.y);
    if (dx > 14 || dy > 14) {
      resetTilt();
      return;
    }
    scheduleTilt(touch.clientX, touch.clientY);
  };

  return (
    <div
      ref={surfaceRef}
      className={`tilt-surface${className ? ` ${className}` : ''}`}
      style={
        {
          '--pointer-x': '50%',
          '--pointer-y': '50%',
          '--rotate-x': '0deg',
          '--rotate-y': '0deg',
          '--tilt-scale': '1',
        } as CSSProperties
      }
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={resetTilt}
      onTouchCancel={resetTilt}
    >
      {children}
      <span className="tilt-sheen" aria-hidden="true" />
    </div>
  );
}
