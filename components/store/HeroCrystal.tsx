"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
function Crystal() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((s) => { if(ref.current){ ref.current.rotation.y = s.clock.elapsedTime * 0.35; } });
  return <Float speed={1} rotationIntensity={0.15} floatIntensity={0.5}><group ref={ref} rotation={[0.26, 0, 0.12]}><mesh scale={0.78}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#e8b64c" metalness={0.9} roughness={0.25} flatShading envMapIntensity={0.6} /></mesh><mesh scale={0.8}><icosahedronGeometry args={[1.02, 1]} /><meshBasicMaterial color="#000000" wireframe transparent opacity={0.08} /></mesh></group></Float>;
}
export function HeroCrystal() {
  return <div className="mx-auto mt-6 w-full max-w-[260px] h-[32svh]"><Canvas camera={{ position: [0, 0, 6.8], fov: 40 }} dpr={[1, 1.8]} gl={{ antialias: true }}><ambientLight intensity={0.55} /><pointLight position={[3, 2.5, 4]} intensity={22} color="#ffd88a" /><pointLight position={[-3, -1, 4]} intensity={16} color="#ffcc66" /><pointLight position={[0, 2, -4]} intensity={10} color="#8b7bff" /><Crystal /><Environment preset="studio" /></Canvas></div>;
}
