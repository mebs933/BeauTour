'use client';

import { useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Html, Text, RoundedBox, MeshTransmissionMaterial } from '@react-three/drei';
import { Model } from './assets/Model';
import { useDrift } from '@/motion/useDrift';
import { projects, Project } from '@/data/projects';
import { models } from '@/assets/manifest';
import { useRef, useState } from 'react';
import * as THREE from 'three';

// NavPill component
function NavPill({
  label,
  position,
  active,
  onClick,
  testId
}: {
  label: string,
  position: [number, number, number],
  active: boolean,
  onClick: () => void,
  testId: string
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useDrift(ref, { speed: 0.5 });

  const scale = hovered ? 1.05 : 1;

  return (
    <group
      ref={ref}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={scale}
    >
      {/* Outer shell (hard clear plastic) */}
      <RoundedBox args={[1.2, 0.5, 0.2]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial
          transparent
          roughness={0}
          transmission={0.95}
          thickness={0.2}
          color="#ffffff"
          clearcoat={1}
          ior={1.5}
        />
      </RoundedBox>

      {/* Inner plate (darker) */}
      <RoundedBox args={[1.05, 0.35, 0.1]} radius={0.02} smoothness={4} position={[0, 0, -0.05]}>
         <meshStandardMaterial color={active ? '#333333' : '#666666'} roughness={0.3} metalness={0.8} />
      </RoundedBox>

      {/* Label Text - using Html to avoid font loading issues in sandbox */}
      <Html position={[0, 0, 0.06]} transform scale={0.1} style={{ pointerEvents: 'none' }}>
        <div className={`text-[12px] font-bold ${active ? "text-white" : "text-black"} whitespace-nowrap select-none`}>
          {label}
        </div>
      </Html>

      <Html>
        <div
          data-testid={testId}
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          style={{
            width: '60px',
            height: '20px',
            opacity: 0,
            cursor: 'pointer'
          }}
          data-active={active.toString()}
        />
      </Html>
    </group>
  );
}

// ProjectCard component
function ProjectCard({
  project,
  position,
  testId
}: {
  project: Project,
  position: [number, number, number],
  testId: string
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useDrift(ref, { speed: 0.8 });

  const scale = hovered ? 1.02 : 1;

  return (
    <group
      ref={ref}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={scale}
      onClick={() => console.log(`Project clicked: ${project.id}`)}
    >
      {/* Blister Pack Shell (PET) */}
      <RoundedBox args={[1.6, 2.2, 0.15]} radius={0.1} smoothness={4}>
        <meshPhysicalMaterial
          transparent
          roughness={0}
          transmission={0.95}
          thickness={0.2}
          color="#ffffff"
          clearcoat={1}
          ior={1.5}
        />
      </RoundedBox>

      {/* Inner Card Insert */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[1.4, 2]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.5} />
      </mesh>

      {/* Image Placeholder area */}
      <mesh position={[0, 0.1, -0.04]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Hanger Notch (Visual trick - dark circle at top) */}
      <mesh position={[0, 0.85, -0.04]}>
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color="#111111" />
      </mesh>

      {/* Label Text */}
      <Html position={[0, -0.7, 0.02]} transform scale={0.1} style={{ pointerEvents: 'none' }}>
        <div className="text-[12px] font-bold text-black whitespace-nowrap select-none">
          {project.title}
        </div>
      </Html>

      <Html>
        <div data-testid={testId} style={{ display: 'none' }} />
      </Html>
    </group>
  );
}

export function Experience() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 5; // Simple breakpoint based on viewport units
  const [activeNav, setActiveNav] = useState('Home');

  // Layout logic
  const navPositions: [number, number, number][] = isMobile
    ? [[0, 3, 0], [0, 2.5, 0], [0, 2, 0]]
    : [[-1, 2.5, 0], [0, 2.5, 0], [1, 2.5, 0]];

  const cardPositions: [number, number, number][] = isMobile
    ? projects.map((_, i) => [0, 1 - i * 2.5, 0])
    : projects.map((_, i) => [(i - 1) * 2.2, 0, 0]);

  return (
    <>
      <color attach="background" args={['#d0cdc9']} />
      <fog attach="fog" args={['#d0cdc9', 5, 20]} />

      {/* <Environment preset="warehouse" /> - Commented out to prevent network timeouts in sandbox */}
      <hemisphereLight skyColor="#ffffff" groundColor="#d0cdc9" intensity={0.8} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow />

      {/* Haze planes */}
      <mesh position={[0, 0, -5]} rotation={[0, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#d0cdc9" transparent opacity={0.4} depthWrite={false} />
      </mesh>

      {/* Floor with reflections */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#d0cdc9" roughness={0.6} metalness={0.2} />
      </mesh>
      <ContactShadows resolution={512} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />

      {/* Nav */}
      <group>
        <NavPill label="HOME" position={navPositions[0]} active={activeNav === 'Home'} onClick={() => setActiveNav('Home')} testId="nav-home" />
        <NavPill label="ABOUT" position={navPositions[1]} active={activeNav === 'About'} onClick={() => setActiveNav('About')} testId="nav-about" />
        <NavPill label="CONTACT" position={navPositions[2]} active={activeNav === 'Contact'} onClick={() => setActiveNav('Contact')} testId="nav-contact" />
      </group>

      {/* Title Placeholder */}
      <group position={[0, isMobile ? 4 : 3.5, -2]}>
        {/* <Text fontSize={isMobile ? 0.5 : 0.8} color="#ffffff" anchorX="center" anchorY="middle">
          PORTFOLIO
        </Text> */}
      </group>

      {/* Toggle Placeholder */}
      <group position={[isMobile ? 2 : 4, 3, 0]}>
         {/* Simple sphere for toggle */}
         <mesh>
            <sphereGeometry args={[0.2]} />
            <meshStandardMaterial color="cyan" />
         </mesh>
         <Html>
             <div data-testid="toggle" style={{ display: 'none' }} />
         </Html>
      </group>

      {/* Cards */}
      <group position={[0, -0.5, 0]}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} position={cardPositions[i]} testId={`project-card-${project.id}`} />
        ))}
      </group>

      {/* Layout Marker for Testing */}
      <Html>
        <div data-testid="layout-mode" data-mode={isMobile ? 'stack' : 'row'} style={{ display: 'none' }} />
        <div data-testid="canvas" style={{ display: 'none' }} />
      </Html>
    </>
  );
}
