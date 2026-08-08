import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, OrbitControls, Center } from '@react-three/drei';
import * as THREE from 'three';

function Emblem({ standing }: { standing: number }) {
  const meshRef = useRef<THREE.Group>(null);
  
  // Rotate faster if standing is better (lower number)
  const rotationSpeed = standing < 20 ? 0.02 : 0.005;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef}>
        {/* Outer Ring */}
        <mesh>
          <torusGeometry args={[2, 0.4, 32, 64]} />
          <meshPhysicalMaterial 
            color="#00ffb7" 
            metalness={0.9} 
            roughness={0.1} 
            clearcoat={1} 
            clearcoatRoughness={0.1}
            transmission={0.5}
            thickness={1}
            ior={1.5}
          />
        </mesh>
        
        {/* Inner Gem */}
        <mesh scale={0.8}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshPhysicalMaterial 
            color="#00674F" 
            metalness={0.5} 
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function Standing3D({ standing }: { standing: number }) {
  return (
    <div className="w-full h-[200px] relative pointer-events-auto cursor-grab active:cursor-grabbing rounded-xl overflow-hidden bg-slate-900/40 backdrop-blur-md border border-white/10 shadow-inner mt-4 mb-6">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 5, 5]} angle={0.2} penumbra={1} intensity={2} color="#00ffb7" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#ffffff" />
        
        <Center>
          <Emblem standing={standing} />
        </Center>
        
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
