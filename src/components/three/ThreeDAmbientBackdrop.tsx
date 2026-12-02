import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { PAGE_THEMES, type PageThemeKey } from '../../lib/pageThemes';

interface SceneProps {
  themeKey: PageThemeKey;
  accentHex: string;
  secondaryHex: string;
}

function AmbientGeometryCluster({ themeKey, accentHex, secondaryHex }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo<[number, number, number][]>(
    () => [
      [-3.4, 1.4, -1.5],
      [3.5, -1.1, -1.2],
      [-2.2, -1.8, -0.5],
      [2.6, 1.7, -2.0],
      [0.2, 2.2, -2.6],
      [-0.6, -2.1, -1.8],
    ],
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const scrollProgress = Math.min(1, window.scrollY / 900);
    const targetX = state.pointer.y * 0.28 + scrollProgress * 0.65;
    const targetY = state.pointer.x * 0.42 + scrollProgress * 1.45;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.09,
      0.05
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      scrollProgress * 1.6,
      0.05
    );

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (0.24 + scrollProgress * 0.4);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * (0.18 + scrollProgress * 0.3);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central theme-specific 3D centerpiece */}
      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.55}>
        {themeKey === 'risk' && (
          <group position={[2.2, 0.2, -1.2]}>
            <mesh>
              <octahedronGeometry args={[1.35, 1]} />
              <meshStandardMaterial
                color={accentHex}
                wireframe
                transparent
                opacity={0.42}
                emissive={accentHex}
                emissiveIntensity={0.45}
              />
            </mesh>
            <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0, 0]}>
              <torusGeometry args={[2.1, 0.03, 16, 90]} />
              <meshBasicMaterial color={secondaryHex} transparent opacity={0.45} />
            </mesh>
            <mesh ref={ring2Ref} rotation={[-Math.PI / 3, 0.4, 0]}>
              <torusGeometry args={[2.65, 0.02, 16, 90]} />
              <meshBasicMaterial color={accentHex} transparent opacity={0.35} />
            </mesh>
          </group>
        )}

        {themeKey === 'rescue' && (
          <group position={[2.1, 0.1, -1.2]}>
            <mesh>
              <icosahedronGeometry args={[1.45, 1]} />
              <meshStandardMaterial
                color={accentHex}
                wireframe
                transparent
                opacity={0.4}
                emissive={secondaryHex}
                emissiveIntensity={0.35}
              />
            </mesh>
            <mesh ref={ringRef} rotation={[0.5, 0.4, 0]}>
              <torusKnotGeometry args={[1.1, 0.14, 90, 16]} />
              <meshStandardMaterial
                color={secondaryHex}
                transparent
                opacity={0.22}
                roughness={0.2}
                metalness={0.6}
              />
            </mesh>
          </group>
        )}

        {themeKey === 'exchange' && (
          <group position={[1.8, 0.1, -1.2]}>
            <mesh>
              <dodecahedronGeometry args={[1.5, 0]} />
              <meshBasicMaterial color={accentHex} wireframe transparent opacity={0.38} />
            </mesh>
            <mesh ref={ringRef} rotation={[Math.PI / 4, 0.2, 0]}>
              <torusGeometry args={[2.35, 0.025, 16, 100]} />
              <meshBasicMaterial color={secondaryHex} transparent opacity={0.42} />
            </mesh>
          </group>
        )}

        {themeKey === 'inventory' && (
          <group position={[2.1, 0.1, -1.2]}>
            <mesh rotation={[0.4, 0.6, 0]}>
              <boxGeometry args={[1.7, 1.7, 1.7]} />
              <meshStandardMaterial
                color={accentHex}
                wireframe
                transparent
                opacity={0.42}
                emissive={accentHex}
                emissiveIntensity={0.35}
              />
            </mesh>
            <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[2.2, 0.025, 16, 80]} />
              <meshBasicMaterial color={secondaryHex} transparent opacity={0.38} />
            </mesh>
          </group>
        )}

        {themeKey === 'forecast' && (
          <group position={[1.9, 0.0, -1.4]}>
            <mesh rotation={[-0.6, 0.3, 0]}>
              <torusKnotGeometry args={[1.25, 0.26, 110, 18]} />
              <meshStandardMaterial
                color={accentHex}
                wireframe
                transparent
                opacity={0.35}
                emissive={secondaryHex}
                emissiveIntensity={0.3}
              />
            </mesh>
          </group>
        )}
      </Float>

      {/* Floating ambient 3D polyhedral satellites */}
      {nodePositions.map(([x, y, z], idx) => (
        <Float key={idx} speed={1.2 + idx * 0.2} floatIntensity={0.7}>
          <mesh position={[x, y, z]}>
            <icosahedronGeometry args={[0.2 + (idx % 2) * 0.12, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? accentHex : secondaryHex}
              emissive={idx % 2 === 0 ? accentHex : secondaryHex}
              emissiveIntensity={0.6}
              transparent
              opacity={0.65}
              wireframe={idx % 3 === 0}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

const BLENDED_BACKDROP_IMAGES: Partial<Record<PageThemeKey, string>> = {
  risk: '/media/risk-observatory-bg.jpg',
  forecast: '/media/forecast-ai-bg.jpg',
  inventory: '/media/inventory-cart-bg.jpg',
};

/**
 * Live React Three Fiber 3D Background for feature pages
 * (Risk Radar, Expiry Rescue, Stock Exchange, Inventory, Demand Forecast).
 */
export function ThreeDAmbientBackdrop({ themeKey }: { themeKey: PageThemeKey }) {
  const theme = PAGE_THEMES[themeKey];
  const blendedBgRef = useRef<HTMLImageElement>(null);
  const bgImageSrc = BLENDED_BACKDROP_IMAGES[themeKey];

  useEffect(() => {
    if (!bgImageSrc || !blendedBgRef.current) return;

    const tween = gsap.fromTo(
      blendedBgRef.current,
      { scale: 1.03 },
      { scale: 1.1, duration: 15, repeat: -1, yoyo: true, ease: 'sine.inOut' }
    );

    const onMove = (e: MouseEvent) => {
      if (!blendedBgRef.current) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gsap.to(blendedBgRef.current, {
        x: nx * -24,
        y: ny * -16,
        duration: 1.0,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      tween.kill();
      window.removeEventListener('mousemove', onMove);
    };
  }, [bgImageSrc]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-slate-950 pointer-events-none select-none"
    >
      {/* Blended page-specific atmospheric image (Risk Radar, Forecast, Inventory) */}
      {bgImageSrc && (
        <img
          ref={blendedBgRef}
          src={bgImageSrc}
          alt=""
          className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] object-cover object-center opacity-40 blur-[1.2px] will-change-transform"
        />
      )}

      {/* Atmospheric theme radial glow */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.backdropGradient }}
      />

      {/* Interactive Mouse-Following 3D R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        className="relative z-10 h-full w-full"
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 5, 4]} intensity={1.4} color="#f8fafc" />
        <pointLight position={[-4, -3, 2]} intensity={1.2} color={theme.accentHex} />
        <pointLight position={[4, 3, -2]} intensity={1.0} color={theme.secondaryHex} />

        <AmbientGeometryCluster
          themeKey={themeKey}
          accentHex={theme.accentHex}
          secondaryHex={theme.secondaryHex}
        />

        <Sparkles
          count={65}
          scale={[12, 7, 5]}
          size={2.4}
          speed={0.45}
          color={theme.accentHex}
          opacity={0.6}
        />
        <Sparkles
          count={35}
          scale={[10, 6, 4]}
          size={1.8}
          speed={0.3}
          color={theme.secondaryHex}
          opacity={0.45}
        />
      </Canvas>

      {/* Subtle architectural perspective grid at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-64 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.accentHex} 1px, transparent 1px), linear-gradient(to bottom, ${theme.accentHex} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to top, black, transparent)',
        }}
      />
    </div>
  );
}
