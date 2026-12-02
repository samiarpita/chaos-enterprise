import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 3D Isometric Neighbourhood Storefront (Mudi Dokan) built with React Three Fiber.
 * Reacts gently to cursor movement and automatically upgrades to a Spline 3D export
 * if /public/scenes/portal-store.splinecode is present.
 */
function IsometricMudiStore() {
  const storeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!storeRef.current) return;
    const targetRotY = -0.45 + state.pointer.x * 0.35;
    const targetRotX = 0.22 + state.pointer.y * 0.18;
    storeRef.current.rotation.y = THREE.MathUtils.lerp(
      storeRef.current.rotation.y,
      targetRotY,
      0.06
    );
    storeRef.current.rotation.x = THREE.MathUtils.lerp(
      storeRef.current.rotation.x,
      targetRotX,
      0.06
    );
  });

  return (
    <group ref={storeRef} position={[0, -0.35, 0]}>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.35}>
        {/* Store Base Platform */}
        <RoundedBox args={[3.2, 0.24, 2.4]} radius={0.08} position={[0, -0.9, 0]}>
          <meshStandardMaterial color="#1c1917" roughness={0.6} metalness={0.2} />
        </RoundedBox>

        {/* Main Store Building */}
        <RoundedBox args={[2.5, 1.55, 1.8]} radius={0.08} position={[0, 0, -0.1]}>
          <meshStandardMaterial color="#292524" roughness={0.45} metalness={0.15} />
        </RoundedBox>

        {/* Warm Glowing Shopfront Window */}
        <RoundedBox args={[1.65, 0.85, 0.08]} radius={0.04} position={[-0.2, 0.05, 0.82]}>
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#f59e0b"
            emissiveIntensity={0.85}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Shop Entrance Door */}
        <RoundedBox args={[0.52, 1.1, 0.08]} radius={0.03} position={[0.88, -0.18, 0.82]}>
          <meshStandardMaterial
            color="#10b981"
            emissive="#047857"
            emissiveIntensity={0.4}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Striped Market Awning Canopy (Amber + Emerald) */}
        {[-0.95, -0.48, 0, 0.48, 0.95].map((x, idx) => (
          <mesh
            key={x}
            position={[x, 0.72, 1.04]}
            rotation={[0.42, 0, 0]}
          >
            <boxGeometry args={[0.46, 0.1, 0.65]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#f59e0b' : '#10b981'}
              roughness={0.35}
            />
          </mesh>
        ))}

        {/* Rooftop Illuminated Signboard */}
        <RoundedBox args={[1.7, 0.36, 0.16]} radius={0.05} position={[0, 1.05, 0.55]}>
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={0.65}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Stacked FMCG Supply Crates beside the Storefront */}
        <RoundedBox args={[0.45, 0.38, 0.45]} radius={0.05} position={[-1.25, -0.58, 0.75]}>
          <meshStandardMaterial color="#d97706" roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.38, 0.34, 0.38]} radius={0.05} position={[-1.22, -0.22, 0.75]}>
          <meshStandardMaterial color="#10b981" roughness={0.4} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export function Portal3DStorefront() {
  const [hasCustomSpline, setHasCustomSpline] = useState(false);
  const splineHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/scenes/portal-store.splinecode', { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) {
          setHasCustomSpline(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasCustomSpline) return;

    const loadViewer = () => {
      if (!splineHostRef.current) return;
      splineHostRef.current.innerHTML = '';
      const el = document.createElement('spline-viewer');
      el.setAttribute('url', '/scenes/portal-store.splinecode');
      el.style.width = '100%';
      el.style.height = '100%';
      splineHostRef.current.appendChild(el);
    };

    const scriptId = 'spline-viewer-runtime';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'module';
      script.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';
      script.onload = loadViewer;
      document.head.appendChild(script);
    } else {
      loadViewer();
    }
  }, [hasCustomSpline]);

  return (
    <div className="h-[320px] w-full sm:h-[380px]">
      {hasCustomSpline ? (
        <div ref={splineHostRef} className="h-full w-full" />
      ) : (
        <Canvas
          camera={{ position: [0, 0.6, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.7} color="#fef3c7" />
          <pointLight position={[-3, 2, 3]} intensity={1.1} color="#10b981" />
          <IsometricMudiStore />
          <Sparkles count={30} scale={5} size={2} speed={0.35} color="#fbbf24" />
        </Canvas>
      )}
    </div>
  );
}
