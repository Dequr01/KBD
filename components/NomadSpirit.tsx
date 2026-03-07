"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const NomadSpirit = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isTranslated, setIsTranslated] = useState(false);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Scene 1: The Identity - Khanabadoosh
    const text1Opacity = useTransform(scrollYProgress, [0.05, 0.15, 0.2, 0.25], [0, 1, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0.05, 0.15, 0.2, 0.25], [50, 0, 0, -50]);
    const text1PointerEvents = useTransform(scrollYProgress, [0.05, 0.06, 0.24, 0.25], ["none", "auto", "auto", "none"]);

    // Scene 2: The Journey - Safar
    const text2Opacity = useTransform(scrollYProgress, [0.3, 0.4, 0.45, 0.55], [0, 1, 1, 0]);
    const text2Y = useTransform(scrollYProgress, [0.3, 0.4, 0.45, 0.55], [50, 0, 0, -50]);
    const text2PointerEvents = useTransform(scrollYProgress, [0.3, 0.4, 0.45, 0.55], ["none", "auto", "auto", "none"]);

    // Scene 3: The Soul - Rooh
    const text3Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.75, 0.85], [0, 1, 1, 0]);
    const text3Y = useTransform(scrollYProgress, [0.6, 0.7, 0.75, 0.85], [50, 0, 0, -50]);
    const text3PointerEvents = useTransform(scrollYProgress, [0.6, 0.7, 0.75, 0.85], ["none", "auto", "auto", "none"]);

    const narrative = [
        {
            id: "meaning",
            urdu: "خانہ بدوش",
            roman: "Khanabadoosh",
            title: "The Identity",
            body: "A soul in constant motion, finding rhythm in the unknown. Our music is an echo of this nomadic spirit.",
            opacity: text1Opacity,
            y: text1Y,
            pointerEvents: text1PointerEvents,
        },
        {
            id: "journey",
            urdu: "ہمارا سفر",
            roman: "Hamara Safar",
            title: "Distinctive Sound",
            body: "Blending Indie Rock and contemporary grooves to create a soundscape that defines the modern nomadic experience.",
            opacity: text2Opacity,
            y: text2Y,
            pointerEvents: text2PointerEvents,
        },
        {
            id: "soul",
            urdu: "روح کا سکون",
            roman: "Rooh ka Sukoon",
            title: "Growth & Spirit",
            body: "Focused on artistic innovation and authentic connections. Hamara maqsad sirf mauseeqi nahi, bal-ke rooh tak pohanchna hai.",
            opacity: text3Opacity,
            y: text3Y,
            pointerEvents: text3PointerEvents,
        },
    ];

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-[#0E0E12] px-6 md:px-12">
            {/* Translate Toggle */}
            <div className="sticky top-24 z-[100] flex justify-end max-w-7xl mx-auto pointer-events-none">
                <motion.button
                    onClick={() => setIsTranslated(!isTranslated)}
                    className="pointer-events-auto flex items-center gap-4 px-6 py-3 rounded-full border border-nomad-gold/20 bg-black/40 backdrop-blur-md group hover:border-nomad-gold/50 transition-all duration-500"
                >
                    <span className="text-[10px] uppercase tracking-[0.4em] text-nomad-gold/60 group-hover:text-nomad-gold transition-colors">
                        {isTranslated ? "Urdu" : "Translate"}
                    </span>
                    <div className="w-8 h-[1px] bg-nomad-gold/20 group-hover:w-12 transition-all duration-500" />
                </motion.button>
            </div>

            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                {/* Cinematic Particles Backdrop */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-nomad-gold/3 blur-[120px] rounded-full" />
                    <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] bg-nomad-gold/3 blur-[100px] rounded-full" />
                </div>

                <div className="relative z-10 max-w-5xl w-full text-center">
                    <AnimatePresence mode="wait">
                        {narrative.map((item) => (
                            <motion.div
                                key={item.id}
                                style={{
                                    opacity: item.opacity,
                                    y: item.y,
                                    pointerEvents: item.pointerEvents,
                                    willChange: "transform, opacity",
                                }}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                            >
                                <div className="space-y-12 max-w-3xl px-8 py-16 rounded-[2rem] bg-black/5 backdrop-blur-[2px] border border-white/5 transition-all duration-700">
                                    <div className="space-y-4">
                                        <motion.div
                                            animate={{
                                                opacity: isTranslated ? 0.3 : 1,
                                                scale: isTranslated ? 0.95 : 1,
                                            }}
                                            className="space-y-2"
                                        >
                                            <h2 className="text-6xl md:text-9xl font-heading text-nomad-gold/90 mb-4 leading-tight" dir="rtl">
                                                {item.urdu}
                                            </h2>
                                            <p className="text-[10px] md:text-xs text-nomad-gold/40 lowercase tracking-[0.8em] font-body uppercase opacity-60">
                                                {item.roman}
                                            </p>
                                        </motion.div>
                                    </div>

                                    <div className="space-y-6 pt-4">
                                        <h3 className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-white/20 font-body">
                                            {item.title}
                                        </h3>
                                        <motion.p
                                            animate={{
                                                scale: isTranslated ? 1.05 : 1,
                                                color: isTranslated ? "#F5F5F5" : "rgba(255,255,255,0.7)",
                                            }}
                                            className="text-2xl md:text-5xl text-white font-heading tracking-wide italic leading-snug transition-colors duration-700"
                                        >
                                            {isTranslated ? item.body : item.body.split(".")[0] + "..."}
                                        </motion.p>
                                    </div>
                                    <div className="w-24 h-[1px] bg-nomad-gold/20 mx-auto mt-12" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default NomadSpirit;
