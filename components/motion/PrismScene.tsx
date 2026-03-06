"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, Stars } from "@react-three/drei";
import * as THREE from "three";

const Prism = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(t / 2) / 4;
        meshRef.current.rotation.y = t / 4;
        meshRef.current.position.y = Math.sin(t / 1.5) / 10;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef}>
                <icosahedronGeometry args={[2, 0]} />
                <MeshDistortMaterial
                    color="#C89B3C"
                    speed={2}
                    distort={0.3}
                    radius={1}
                    metalness={0.9}
                    roughness={0.1}
                    emissive="#C89B3C"
                    emissiveIntensity={0.2}
                    transparent
                    opacity={0.8}
                />
            </mesh>
        </Float>
    );
};

const NomadDust = () => {
    const count = 1000;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
        }
        return pos;
    }, []);

    const pointsRef = useRef<THREE.Points>(null);
    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color="#C89B3C"
                transparent
                opacity={0.4}
                sizeAttenuation
            />
        </points>
    );
};

const PrismScene = () => {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#C89B3C" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#E63946" />

                <Prism />
                <NomadDust />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Subtle noise/grain could be added here as a post-processing effect if needed */}
            </Canvas>
        </div>
    );
};

export default PrismScene;
