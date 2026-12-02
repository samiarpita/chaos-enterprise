import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function RetailOrbitalCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Mouse-following gentle tilt
    const targetX = state.pointer.y * 0.38;
    const targetY = state.pointer.x * 0.55;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.18,
      0.06
    );

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        {/* Central smart inventory cube */}
        <mesh>
          <boxGeometry args={[1.35, 1.35, 1.35]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#065f46"
            emissiveIntensity={0.75}
            roughness={0.22}
            metalness={0.7}
            wireframe={false}
          />
        </mesh>

        {/* Outer wireframe shield */}
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color="#34d399" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Orbiting neighbourhood shop nodes */}
        {[
          [2.1, 0.5, 0],
          [-2.0, -0.6, 0.5],
          [0.3, 1.8, -0.7],
          [-0.4, -1.7, 0.8],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#fbbf24' : '#34d399'}
              emissive={idx % 2 === 0 ? '#d97706' : '#059669'}
              emissiveIntensity={1.1}
            />
          </mesh>
        ))}
      </Float>

      {/* Orbital connection rings */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.25, 0.025, 16, 80]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[2.55, 0.02, 16, 80]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/** Mouse-reactive 3D Three.js retail network sphere for the Welcome/Login stage. */
export function HeroOrbitalScene() {
  return (
    <div className="h-[320px] w-full sm:h-[380px] lg:h-[430px]">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#ecfdf5" />
        <pointLight position={[-4, -3, 2]} intensity={1.2} color="#f59e0b" />
        <RetailOrbitalCore />
        <Sparkles
          count={45}
          scale={5.5}
          size={2.2}
          speed={0.45}
          color="#6ee7b7"
        />
      </Canvas>
    </div>
  );
}
