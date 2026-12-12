"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
function Crystal() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => { if(ref.current){ ref.current.rotation.y = s.clock.elapsedTime * 0.6; ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.4) * 0.2; } });
  return <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}><mesh ref={ref} scale={2.1}><octahedronGeometry args={[1.15, 0]} /><meshPhysicalMaterial color="#e8c07a" metalness={0.9} roughness={0.08} clearcoat={1} clearcoatRoughness={0.08} emissive="#d9a441" emissiveIntensity={0.22} transmission={0.15} /></mesh></Float>;
}
export function HeroCrystal() {
  return <div className="h-[42svh] w-full max-w-[420px] mx-auto"><Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.8]}><ambientLight intensity={0.9} /><directionalLight position={[5, 5, 5]} intensity={2.5} color="#ffd88a" /><directionalLight position={[-5, 0, -5]} intensity={1.4} color="#ffcc66" /><pointLight position={[0, -3, 3]} intensity={8} color="#f5c86a" /><Crystal /><Environment preset="city" /></Canvas></div>;
}
