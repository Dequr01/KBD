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
                <icosahedronGeometry args={[2, 3]} />
                <MeshDistortMaterial
                    color="#C89B3C"
                    speed={3}
                    distort={0.4}
                    radius={1}
                    metalness={0.2}
                    roughness={0.05}
                    transmission={0.9}
                    thickness={1.5}
                    ior={1.5}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    emissive="#C89B3C"
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.9}
                />
            </mesh>
        </Float>
    );
};

const NomadDust = () => {
    const count = 2000;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const radius = 20;
        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
            const phi = THREE.MathUtils.randFloat(0, Math.PI);
            const r = THREE.MathUtils.randFloat(0, radius);
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, []);

    const pointsRef = useRef<THREE.Points>(null);
    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
        pointsRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.5;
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
                size={0.03}
                color="#C89B3C"
                transparent
                opacity={0.3}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

const PrismScene = () => {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#C89B3C" />
                <pointLight position={[-10, -10, 5]} intensity={1.5} color="#C89B3C" />
                <pointLight position={[0, 0, -5]} intensity={1} color="#E63946" />
                <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={2} decay={2} color="#C89B3C" />

                <Prism />
                <NomadDust />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Subtle noise/grain could be added here as a post-processing effect if needed */}
            </Canvas>
        </div>
    );
};

export default PrismScene;
