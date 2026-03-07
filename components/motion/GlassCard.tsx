"use client";

import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    glowColor?: string;
}

const GlassCard = ({ children, className = "", glowColor = "#C89B3C" }: GlassCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const mouseXSpring = useSpring(x, springConfig);
    const mouseYSpring = useSpring(y, springConfig);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);

        if (cardRef.current) {
            cardRef.current.style.setProperty("--local-x", `${mouseX}px`);
            cardRef.current.style.setProperty("--local-y", `${mouseY}px`);
        }
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div style={{ perspective: "1000px", WebkitPerspective: "1000px" }}>
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    WebkitTransformStyle: "preserve-3d",
                }}
                className={`relative group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl transition-colors duration-500 hover:border-white/20 ${className}`}
            >
                <div
                    style={{ transform: "translateZ(50px)", WebkitTransform: "translateZ(50px)" }}
                    className="relative z-10"
                >
                    {children}
                </div>

                {/* Hover Glow */}
                <div
                    className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                    style={{
                        background: `radial-gradient(400px circle at var(--local-x, 50%) var(--local-y, 50%), ${glowColor}25, transparent 60%)`,
                    }}
                />
            </motion.div>
        </div>
    );
};

export default GlassCard;
