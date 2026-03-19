import React, { useState, useRef } from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

interface CoinAttractionButtonProps extends HTMLMotionProps<"a"> {
  children: React.ReactNode;
}

// Single glossy 3D Coin Model
function Coin({ isHovered, index, total }: { isHovered: boolean; index: number; total: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Setup fixed parameters on mount for high-performance useFrame loop
  const { current: params } = useRef({
    angle: (index / total) * Math.PI * 2,
    radius: 3.5 + Math.random() * 1.5, // Spread factor
    speed: 0.8 + Math.random() * 0.4,
    rotXSpeed: Math.random() * 0.04 - 0.02,
    rotYSpeed: Math.random() * 0.08 + 0.02, 
    rotZSpeed: Math.random() * 0.04 - 0.02,
  });

  const { current: startPos } = useRef({
    x: Math.cos(params.angle) * params.radius,
    y: Math.sin(params.angle) * params.radius,
  });

  useFrame((state) => {
    if (!meshRef.current) return;
    
    if (isHovered) {
      // Magnetic pull: Suck coins rapidly to [0,0,0] & scale down
      meshRef.current.position.lerp(new THREE.Vector3(0, 0, 0), 0.15);
      meshRef.current.scale.lerp(new THREE.Vector3(0, 0, 0), 0.15);
    } else {
      // Idle float: Wobbly rotation and subtle up/down wave
      const t = state.clock.getElapsedTime() * params.speed;
      const x = startPos.x + Math.sin(t) * 0.3;
      const y = startPos.y + Math.cos(t) * 0.4;
      
      meshRef.current.position.lerp(new THREE.Vector3(x, y, 0), 0.1);
      
      // Pop scale back to 1 instantly when recovering from hover
      meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      
      // Continuous tumbling to showcase rich metallic lighting
      meshRef.current.rotation.x += params.rotXSpeed;
      meshRef.current.rotation.y += params.rotYSpeed;
      meshRef.current.rotation.z += params.rotZSpeed;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Thin cylinder perfectly mirrors a coin */}
      <cylinderGeometry args={[0.35, 0.35, 0.04, 32]} />
      <meshStandardMaterial 
        color="#FDE047" // Bright golden yellow
        metalness={1.0}
        roughness={0.15} // Extremely glossy
        envMapIntensity={2.5} // High environment reflection
      />
    </mesh>
  );
}

// High-fidelity R3F Scene setup
function CoinScene({ isHovered }: { isHovered: boolean }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} />
      {/* City environment maps provide realistic urban gold reflections */}
      <Environment preset="city" />
      
      {Array.from({ length: 8 }).map((_, i) => (
        <Coin key={i} index={i} total={8} isHovered={isHovered} />
      ))}
    </>
  );
}

export function CoinAttractionButton({ children, className = "", ...props }: CoinAttractionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative inline-flex items-center justify-center w-full sm:w-auto"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      {/* 
        3D Canvas Overlay 
        Configured to be wider than the button to give the coins deep orbital space 
      */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none z-0">
        <Canvas camera={{ position: [0, 0, 9], fov: 45 }}>
          <React.Suspense fallback={null}>
            <CoinScene isHovered={isHovered} />
          </React.Suspense>
        </Canvas>
      </div>

      {/* Main Anchor link & UI Button */}
      <motion.a
        className={`relative z-10 ${className}`}
        animate={
          isHovered
            ? {
                scale: [1, 1.05, 1],
                filter: [
                  "brightness(1)", 
                  "brightness(1.5) drop-shadow(0 0 15px rgba(198,167,94,0.8))", 
                  "brightness(1) drop-shadow(0 0 0px rgba(198,167,94,0))"
                ],
                // Wait for the 3D meshes to crash into center (0.25s) before pulsing the UI button
                transition: { duration: 0.4, delay: 0.25 }
              }
            : {
                scale: 1,
                filter: "brightness(1) drop-shadow(0 0 0px rgba(198,167,94,0))",
                transition: { duration: 0.2 }
              }
        }
        whileTap={{ scale: 0.96 }}
        {...props}
      >
        {children}
      </motion.a>
    </div>
  );
}
