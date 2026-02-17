'use client';

import { useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Html, Text } from '@react-three/drei';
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
  useDrift(ref, { speed: 0.5 });

  return (
    <group ref={ref} position={position} onClick={onClick}>
      <Model
        url={`/models/${models.navPill}`}
        fallback={
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.15, 0.6, 4, 8]} />
            <meshStandardMaterial color={active ? '#ffffff' : '#444444'} emissive={active ? '#222222' : '#000000'} roughness={0.2} metalness={0.8} />
          </mesh>
        }
      />
      {/* <Text position={[0, 0, 0.2]} fontSize={0.12} color={active ? "black" : "white"} anchorX="center" anchorY="middle">
        {label}
      </Text> */}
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
  useDrift(ref, { speed: 0.8 });

  return (
    <group ref={ref} position={position}>
      <Model
        url={`/models/${models.card}`}
        fallback={
          <mesh>
            <boxGeometry args={[1.5, 2, 0.1]} />
            <meshPhysicalMaterial
              color="#111"
              roughness={0.1}
              metalness={0.1}
              transmission={0.5}
              thickness={0.5}
            />
          </mesh>
        }
      />
      {/* <Text position={[0, 0.8, 0.1]} fontSize={0.15} color="white" anchorX="center" anchorY="middle" maxWidth={1.4}>
        {project.title}
      </Text> */}
      <Html transform position={[0, -0.5, 0.06]} scale={0.1}>
        <div className="w-32 text-center text-white text-xs select-none pointer-events-none">
          {project.description}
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
      <color attach="background" args={['#202025']} />
      <fog attach="fog" args={['#202025', 5, 15]} />

      {/* <Environment preset="city" /> */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow />

      {/* Floor with reflections */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#202025" roughness={0.2} metalness={0.5} />
      </mesh>
      <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />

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
