'use client';

import { useGLTF } from '@react-three/drei';
import { useState, useEffect } from 'react';
import { GroupProps } from '@react-three/fiber';

interface ModelProps extends GroupProps {
  url: string;
  fallback?: React.ReactNode;
}

export function Model({ url, fallback, ...props }: ModelProps) {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if the file exists
    fetch(url, { method: 'HEAD' })
      .then((res) => setExists(res.ok))
      .catch(() => setExists(false));
  }, [url]);

  if (exists === null) return null; // Pending check

  if (exists) {
    return <GLBModel url={url} {...props} />;
  }

  // Default placeholder if no fallback provided
  return (
    <group {...props}>
      {fallback || (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="hotpink" wireframe />
        </mesh>
      )}
    </group>
  );
}

function GLBModel({ url, ...props }: ModelProps) {
  const { scene } = useGLTF(url);
  const clone = scene.clone();
  return <primitive object={clone} {...props} />;
}
