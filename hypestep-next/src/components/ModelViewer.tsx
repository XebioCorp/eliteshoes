'use client';

import React, { useRef, Suspense, ErrorInfo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Pre-load the generic gltf model
useGLTF.preload('/models/shoe.glb');

class ErrorBoundary extends React.Component<{ fallback: React.ReactNode, children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function RealisticShoe({ modelSrc }: { modelSrc?: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  // Try to load specific sneaker or fallback to generic
  const target = modelSrc || '/models/shoe.glb';
  const { scene } = useGLTF(target);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={meshRef}>
      <primitive object={scene} />
    </group>
  );
}

function Loader() {
  return (
    <mesh>
      <boxGeometry args={[3, 1.5, 1]} />
      <meshStandardMaterial 
        color="#e5e7eb" 
        wireframe={true} 
      />
    </mesh>
  );
}

export function ModelViewer({ sneakerId }: { sneakerId?: string }) {
  const modelSrc = sneakerId ? `/models/${sneakerId}.glb` : undefined;

  return (
    <div className="w-full h-full bg-gray-50/50 rounded-3xl overflow-hidden cursor-move relative border border-gray-100">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 2, 5], fov: 45 }}>
        <color attach="background" args={['#f9fafb']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <Environment preset="city" />
        
        <ErrorBoundary fallback={
          <Suspense fallback={<Loader />}>
            <Stage environment="city" intensity={0.5}>
              <RealisticShoe modelSrc="/models/shoe.glb" />
            </Stage>
          </Suspense>
        }>
          <Suspense fallback={<Loader />}>
            <Stage environment="city" intensity={0.5}>
              <RealisticShoe modelSrc={modelSrc} />
            </Stage>
          </Suspense>
        </ErrorBoundary>
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          autoRotate={false}
        />
      </Canvas>
      <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        Vista 360º interactiva
      </div>
      <div className="absolute top-4 left-4 bg-black text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
        Modelo AI HypeStep
      </div>
    </div>
  );
}
