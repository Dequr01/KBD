"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const NomadSpirit = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const text1Opacity = useTransform(scrollYProgress, [0.05, 0.15, 0.25], [0, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0.05, 0.15, 0.25], [50, 0, -50]);

    const text2Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [0, 1, 0]);
    const text2Y = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [50, 0, -50]);

    const text3Opacity = useTransform(scrollYProgress, [0.65, 0.75, 0.85], [0, 1, 0]);
    const text3Y = useTransform(scrollYProgress, [0.65, 0.75, 0.85], [50, 0, -50]);

    const text1PointerEvents = useTransform(scrollYProgress, [0.05, 0.06, 0.24, 0.25], ["none", "auto", "auto", "none"]);
    const text2PointerEvents = useTransform(scrollYProgress, [0.35, 0.36, 0.54, 0.55], ["none", "auto", "auto", "none"]);
    const text3PointerEvents = useTransform(scrollYProgress, [0.65, 0.66, 0.84, 0.85], ["none", "auto", "auto", "none"]);

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-[#0E0E12] px-6 md:px-12">
            {/* Narrative Progress */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                {/* Cinematic Particles Backdrop */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-nomad-gold/5 blur-[120px] rounded-full" />
                    <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] bg-nomad-gold/5 blur-[100px] rounded-full" />
                </div>

                <div className="relative z-10 max-w-5xl w-full text-center">
                    {/* Scene 1: Meaning */}
                    <motion.div
                        style={{
                            opacity: text1Opacity,
                            y: text1Y,
                            pointerEvents: text1PointerEvents
                        }}
                        className="space-y-8 absolute inset-0 flex flex-col items-center justify-center p-6"
                    >
                        <h2 className="text-6xl md:text-9xl font-heading text-nomad-gold drop-shadow-2xl" dir="rtl">
                            معنی
                        </h2>
                        <h3 className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-nomad-gold/40">The Meaning</h3>
                        <p className="text-2xl md:text-5xl font-heading leading-tight text-white/95 max-w-3xl">
                            <span className="text-nomad-gold">Khanabadoosh</span> ایک نام نہیں۔ ایک کیفیت کا نام ہے، جہاں روح حرکت میں سکون پاتی ہے۔
                        </p>
                    </motion.div>

                    {/* Scene 2: Journey */}
                    <motion.div
                        style={{
                            opacity: text2Opacity,
                            y: text2Y,
                            pointerEvents: text2PointerEvents
                        }}
                        className="space-y-8 absolute inset-0 flex flex-col items-center justify-center p-6"
                    >
                        <h2 className="text-6xl md:text-9xl font-heading text-nomad-gold drop-shadow-2xl" dir="rtl">
                            سفر
                        </h2>
                        <h2 className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-nomad-gold/40">The Journey</h2>
                        <p className="text-2xl md:text-5xl font-heading leading-tight text-white/95 max-w-4xl">
                            ہمارا ماننا ہے کہ موسیقی ایک راستہ ہے۔ ایک ایسا سفر جس کی کوئی سرحد نہیں، کوئی دیوار نہیں۔
                        </p>
                    </motion.div>

                    {/* Scene 3: Soul */}
                    <motion.div
                        style={{
                            opacity: text3Opacity,
                            y: text3Y,
                            pointerEvents: text3PointerEvents
                        }}
                        className="space-y-8 absolute inset-0 flex flex-col items-center justify-center p-6"
                    >
                        <h2 className="text-6xl md:text-9xl font-heading text-nomad-gold drop-shadow-2xl" dir="rtl">
                            روح
                        </h2>
                        <h2 className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-nomad-gold/40">The Soul</h2>
                        <p className="text-2xl md:text-5xl font-heading leading-tight text-white/95 max-w-5xl">
                            ہر دُھن ایک قدم ہے اس انجان منزل کی طرف، جہاں مسافر کبھی راستہ نہیں بھولتے۔
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default NomadSpirit;
