import { Component, ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useCanUse3D } from '../hooks/useLowPower';

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function TopographicEmblem({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const terrainRef = useRef<THREE.Mesh>(null);

  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4.6, 4.6, 28, 28);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const peak =
        Math.exp(-dist * dist * 0.42) * 1.15 +
        Math.sin(x * 1.8) * Math.cos(y * 1.5) * 0.16;
      const mask = Math.max(0, 1 - dist / 2.35);
      pos.setZ(i, peak * mask);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.22;
    }
    if (terrainRef.current) {
      terrainRef.current.position.y = -0.7 + Math.sin(t * 0.8) * 0.06;
    }
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={groupRef}>
          {/* Stylized Dharmapuri Globe / Heritage Orb */}
          <mesh position={[0, 0.38, 0]}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color={isDark ? '#0ea5e9' : '#0284c7'}
              wireframe
              emissive="#38bdf8"
              emissiveIntensity={isDark ? 0.55 : 0.25}
              transparent
              opacity={0.78}
            />
          </mesh>

          {/* Inner golden Sangam core */}
          <mesh position={[0, 0.38, 0]}>
            <octahedronGeometry args={[0.48, 0]} />
            <meshStandardMaterial
              color="#fbbf24"
              metalness={0.75}
              roughness={0.22}
              emissive="#f59e0b"
              emissiveIntensity={0.42}
            />
          </mesh>

          {/* Orbital Kaveri Ring */}
          <mesh ref={ringRef} position={[0, 0.38, 0]} rotation={[Math.PI / 2.35, 0.25, 0]}>
            <torusGeometry args={[1.48, 0.035, 16, 80]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0ea5e9"
              emissiveIntensity={0.7}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>

          {/* Second tilted saffron heritage ring */}
          <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 3.1, -0.55, 0.4]}>
            <torusGeometry args={[1.72, 0.02, 12, 80]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.45}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Eastern Ghats & Theerthamalai wireframe terrain */}
          <mesh
            ref={terrainRef}
            geometry={terrainGeo}
            rotation={[-Math.PI / 2.05, 0, 0]}
            position={[0, -0.7, 0]}
          >
            <meshStandardMaterial
              color={isDark ? '#10b981' : '#059669'}
              wireframe
              emissive="#10b981"
              emissiveIntensity={isDark ? 0.35 : 0.15}
              transparent
              opacity={isDark ? 0.55 : 0.48}
            />
          </mesh>

          {/* Subtle glowing peak beacon */}
          <mesh position={[0, 0.48, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={65}
        scale={[6, 4.5, 6]}
        size={isDark ? 2.6 : 2}
        speed={0.35}
        color="#fcd34d"
        opacity={0.65}
      />
      <Sparkles
        count={45}
        scale={[6.5, 4, 6.5]}
        size={2.2}
        speed={0.28}
        color="#38bdf8"
        opacity={0.55}
      />
    </group>
  );
}

function HeroFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-saffron-500/20 blur-3xl" />
      <div className="absolute h-56 w-56 translate-x-8 translate-y-6 rounded-full bg-kaveri-500/20 blur-3xl" />
      <img
        src="/icons/icon-512.svg"
        alt="Discover Dharmapuri Emblem"
        className="relative h-48 w-48 drop-shadow-2xl md:h-60 md:w-60 animate-pulse"
      />
    </div>
  );
}

export function HeroScene3D({ isDark }: { isDark: boolean }) {
  const canUse3D = useCanUse3D();

  if (!canUse3D) {
    return <HeroFallbackVisual />;
  }

  return (
    <SceneErrorBoundary fallback={<HeroFallbackVisual />}>
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.15, 4.9], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={isDark ? 0.55 : 0.85} />
          <directionalLight position={[5, 6, 4]} intensity={1.2} color="#fde68a" />
          <pointLight position={[-4, 2, -2]} intensity={0.9} color="#38bdf8" />
          <pointLight position={[3, -2, 3]} intensity={0.6} color="#10b981" />
          <TopographicEmblem isDark={isDark} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.55}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 1.9}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
