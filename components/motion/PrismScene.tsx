"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Stars, Html } from "@react-three/drei";
import * as THREE from "three";

const UrduSeal = () => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!groupRef.current) return;

        // Gentle idle float
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12;

        // Smooth mouse-driven parallax tilt
        const targetX = (-state.pointer.y * Math.PI) / 10;
        const targetY = (state.pointer.x * Math.PI) / 10;

        groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
        groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
    });

    return (
        <group ref={groupRef}>
            {/* The Coin Base */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[2, 2, 0.1, 64]} />
                <meshStandardMaterial
                    color="#C89B3C"
                    metalness={0.9}
                    roughness={0.2}
                />
            </mesh>

            {/* The Raised Outer Ring (Seal Rim) */}
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
                <torusGeometry args={[1.8, 0.08, 16, 100]} />
                <meshStandardMaterial
                    color="#C89B3C"
                    metalness={1}
                    roughness={0.4}
                />
            </mesh>

            {/* Inner Ring Detail */}
            <mesh position={[0, 0, 0.05]}>
                <ringGeometry args={[1.3, 1.35, 64]} />
                <meshStandardMaterial
                    color="#A87B1C"
                    metalness={0.8}
                    roughness={0.5}
                />
            </mesh>

            {/* Native DOM Text for Ultra-Crisp Urdu Rendering */}
            <Html transform position={[0, 0, 0.06]} distanceFactor={6} zIndexRange={[100, 0]} pointerEvents="none">
                <div className="flex flex-col items-center justify-center p-6 rounded-full backdrop-blur-[2px]">
                    <span
                        className="font-heading text-[#0E0E12] tracking-widest leading-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.2)]"
                        style={{ fontSize: '4rem', fontWeight: 600 }}
                        dir="rtl"
                    >
                        خانہ بدوش
                    </span>
                    <span
                        className="font-body text-[#0E0E12]/80 uppercase mt-4 drop-shadow-[0_1px_1px_rgba(255,255,255,0.1)]"
                        style={{ fontSize: '0.6rem', letterSpacing: '0.6em' }}
                    >
                        Khanabadoosh
                    </span>
                </div>
            </Html>
        </group>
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

                <UrduSeal />
                <NomadDust />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Subtle noise/grain could be added here as a post-processing effect if needed */}
            </Canvas>
        </div>
    );
};

export default PrismScene;
