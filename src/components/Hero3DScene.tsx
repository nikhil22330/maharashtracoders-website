import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

export interface HeroPointerRef {
  x: number;
  y: number;
}

interface Hero3DSceneProps {
  pointerRef: MutableRefObject<HeroPointerRef>;
  compactLayout: boolean;
}

export default function Hero3DScene({
  pointerRef,
  compactLayout,
}: Hero3DSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const compactRef = useRef(compactLayout);
  compactRef.current = compactLayout;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !compactRef.current,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance',
    });
    const updatePixelRatio = () => {
      const cap = compactRef.current ? 1.25 : 1.5;
      renderer.setPixelRatio(Math.min(cap, window.devicePixelRatio || 1));
    };
    updatePixelRatio();
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'hero-3d-canvas';
    renderer.domElement.style.pointerEvents = 'none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0, 7.2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
    keyLight.position.set(5, 6, 6);
    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.45);
    rimLight.position.set(-6, -3, 3);
    scene.add(ambient, keyLight, rimLight);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const coreGeo = new THREE.IcosahedronGeometry(1.16, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.78,
      roughness: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cluster.add(coreMesh);

    const shellGeo = new THREE.IcosahedronGeometry(1.68, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x3f3f46,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    cluster.add(shellMesh);

    const ringAGeo = new THREE.TorusGeometry(2.34, 0.032, 10, 48);
    const ringAMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.9,
      roughness: 0.18,
    });
    const ringAMesh = new THREE.Mesh(ringAGeo, ringAMat);
    ringAMesh.rotation.set(Math.PI * 0.34, 0.22, 0);
    cluster.add(ringAMesh);

    const ringBGeo = new THREE.TorusGeometry(2.84, 0.02, 10, 48);
    const ringBMat = new THREE.MeshStandardMaterial({
      color: 0x71717a,
      metalness: 0.85,
      roughness: 0.24,
      transparent: true,
      opacity: 0.78,
    });
    const ringBMesh = new THREE.Mesh(ringBGeo, ringBMat);
    ringBMesh.rotation.set(-Math.PI * 0.28, -0.35, 0.4);
    cluster.add(ringBMesh);

    const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const cubeDarkMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.88,
      roughness: 0.2,
    });
    const cubeSlateMat = new THREE.MeshStandardMaterial({
      color: 0x52525b,
      metalness: 0.85,
      roughness: 0.24,
    });
    const octGeo = new THREE.OctahedronGeometry(0.24, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.9,
      roughness: 0.18,
    });

    const sat1 = new THREE.Mesh(cubeGeo, cubeDarkMat);
    const sat2 = new THREE.Mesh(cubeGeo, cubeSlateMat);
    const sat3 = new THREE.Mesh(octGeo, octMat);
    cluster.add(sat1, sat2, sat3);

    const heroTarget = host.closest('.hero-section') ?? host;
    let heroExitY = 0;

    const syncSize = () => {
      updatePixelRatio();
      const width = Math.max(1, host.clientWidth || window.innerWidth);
      const height = Math.max(1, host.clientHeight || 640);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      heroExitY = Math.max(
        0,
        window.scrollY + heroTarget.getBoundingClientRect().bottom,
      );
    };

    const startTime = performance.now();
    let lastTime = startTime;

    const renderFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      const compact = compactRef.current;
      const scrollMax = Math.max(420, window.innerHeight || 720);
      const scrollProgress = Math.min(2, window.scrollY / scrollMax);
      const ptrX = pointerRef.current.x;
      const ptrY = pointerRef.current.y;

      const baseX = compact ? 0.65 : 1.35;
      const baseY = compact ? 0.72 : 0.08;
      const targetPosY = baseY + Math.sin(t * 1.1) * 0.18 - scrollProgress * 0.45;
      const targetRotX = 0.24 + ptrY * 0.34 + scrollProgress * 1.15;
      const targetRotY = 0.38 + ptrX * 0.44 + scrollProgress * 1.9;
      const lerpAlpha = Math.min(1, delta * 5);

      cluster.position.x = baseX;
      cluster.position.y += (targetPosY - cluster.position.y) * lerpAlpha;
      cluster.rotation.x += (targetRotX - cluster.rotation.x) * lerpAlpha;
      cluster.rotation.y += (targetRotY - cluster.rotation.y) * lerpAlpha;
      cluster.scale.setScalar(compact ? 0.56 : 0.86);

      coreMesh.rotation.y += delta * 0.44;
      coreMesh.rotation.x += delta * 0.26;
      shellMesh.rotation.y -= delta * 0.24;
      shellMesh.rotation.z += delta * 0.16;
      ringAMesh.rotation.z += delta * 0.34;
      ringAMesh.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.5) * 0.14;
      ringBMesh.rotation.z -= delta * 0.26;
      ringBMesh.rotation.y = -Math.PI * 0.26 + Math.cos(t * 0.45) * 0.12;

      sat1.position.set(
        Math.cos(t * 0.7) * 2.55,
        Math.sin(t * 1.2) * 0.55 + 0.35,
        Math.sin(t * 0.7) * 1.75,
      );
      sat1.rotation.x += delta * 0.8;
      sat1.rotation.y += delta * 0.6;

      sat2.position.set(
        Math.cos(t * 0.55 + 2.2) * 2.95,
        Math.cos(t * 1.05 + 1.1) * 0.7 - 0.25,
        Math.sin(t * 0.55 + 2.2) * 2.1,
      );
      sat2.rotation.y -= delta * 0.7;
      sat2.rotation.z += delta * 0.5;

      sat3.position.set(
        Math.cos(t * 0.65 + 4.2) * 2.25,
        Math.sin(t * 0.95 + 2.4) * 0.85,
        Math.sin(t * 0.65 + 4.2) * 2.35,
      );
      sat3.rotation.x -= delta * 0.6;
      sat3.rotation.z -= delta * 0.75;

      renderer.render(scene, camera);
    };

    // Set initial non-lerped pose so Frame 1 is centered cleanly before first rAF tick
    const compact = compactRef.current;
    cluster.position.set(compact ? 0.72 : -0.15, compact ? 1.1 : 0.42, 0);
    cluster.rotation.set(0.24, 0.38, 0);
    cluster.scale.setScalar(compact ? 0.56 : 0.86);
    sat1.position.set(2.55, 0.35, 0);
    sat2.position.set(-1.74, 0.07, 2.38);
    sat3.position.set(-1.1, 0.57, -1.96);

    syncSize();
    renderFrame(startTime);

    let rafId = 0;
    let isRunning = false;
    let inView = true;
    let pageVisible = !document.hidden;

    const loop = (now: number) => {
      if (!isRunning) return;
      renderFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    const syncLoopState = () => {
      const shouldRun = inView && pageVisible;
      host.dataset.webglActive = shouldRun ? 'true' : 'false';
      if (shouldRun && !isRunning) {
        isRunning = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      } else if (!shouldRun && isRunning) {
        isRunning = false;
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    syncLoopState();

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      syncLoopState();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let heroObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (inView !== entry.isIntersecting) {
            inView = entry.isIntersecting;
            syncLoopState();
          }
        },
        { threshold: 0.01 },
      );
      heroObserver.observe(heroTarget);
    }

    const onScrollBoundary = () => {
      if (heroExitY <= 0) return;
      const nextInView = window.scrollY < heroExitY;
      if (nextInView !== inView) {
        inView = nextInView;
        syncLoopState();
      }
    };

    const onResize = () => {
      syncSize();
      onScrollBoundary();
      renderFrame(performance.now());
    };

    window.addEventListener('scroll', onScrollBoundary, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(host);
    }

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      heroObserver?.disconnect();
      window.removeEventListener('scroll', onScrollBoundary);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      ringAGeo.dispose();
      ringAMat.dispose();
      ringBGeo.dispose();
      ringBMat.dispose();
      cubeGeo.dispose();
      cubeDarkMat.dispose();
      cubeSlateMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [pointerRef]);

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  );
}
