import { useEffect, useState } from 'react';

export function useCanUse3D() {
  const [canUse3D, setCanUse3D] = useState(true);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      const cores = navigator.hardwareConcurrency || 4;
      // Gracefully fall back on no-WebGL, reduced-motion, or ultra-low-core devices
      if (!gl || reducedMotion || cores <= 1) {
        setCanUse3D(false);
      }
    } catch {
      setCanUse3D(false);
    }
  }, []);

  return canUse3D;
}
