'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Experience } from './Experience';
import { ErrorBoundary } from './ErrorBoundary';

export function Scene() {
  return (
    <Canvas
      className="w-full h-full block"
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]} // Support high-DPI screens
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ErrorBoundary>
          <Experience />
        </ErrorBoundary>
      </Suspense>
    </Canvas>
  );
}
