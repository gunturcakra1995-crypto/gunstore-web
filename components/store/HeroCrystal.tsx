"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";
function Crystal({ mouse }: { mouse: any }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.005;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouse.y * 0.4, 0.05);
  });
  return <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.2}><mesh ref={ref}><icosahedronGeometry args={[1.4, 0]} /><MeshTransmissionMaterial backside thickness={1} roughness={0.1} transmission={0.9} ior={1.4} chromaticAberration={0.2} color="#D4AF7A" /></mesh></Float>;
}
export default function HeroCrystal() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setReduced(true); }, []);
  if (reduced) return <div className="grid h-[280px] place-items-center"><img src="/media/poster.svg" alt="GunStore" className="h-40 w-40" /></div>;
  return <div className="h-[280px] md:h-[360px]" onPointerMove={(e) => setMouse({ x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 })}><Canvas camera={{ position: [0, 0, 5] }} dpr={[1, 1.5]}><ambientLight intensity={0.8} /><pointLight position={[5, 5, 5]} intensity={20} color="#D4AF7A" /><pointLight position={[-5, -5, 5]} intensity={10} color="#7C6CFF" /><Crystal mouse={mouse} /></Canvas></div>;
}
