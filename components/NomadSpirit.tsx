"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const NomadSpirit = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef1 = useRef<HTMLDivElement>(null);
    const textRef2 = useRef<HTMLDivElement>(null);
    const textRef3 = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=3000",
                    scrub: 1, // Smooth scrubbing
                    pin: true,
                }
            });

            // Slide 1: Fade out rapidly
            tl.to(textRef1.current, { opacity: 0, y: -50, pointerEvents: "none", duration: 1 })
                // Slide 2: Fade in, then fade out
                .fromTo(textRef2.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, pointerEvents: "auto", duration: 1 }, "-=0.5")
                .to(textRef2.current, { opacity: 0, y: -50, pointerEvents: "none", duration: 1 })
                // Slide 3: Fade in
                .fromTo(textRef3.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, pointerEvents: "auto", duration: 1 }, "-=0.5");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const narrative = [
        {
            ref: textRef1,
            urdu: "خانہ بدوش",
            title: "The Identity",
            body: "A soul in constant motion, finding rhythm in the unknown. We are the nomads of sound.",
            initialOpacity: 1,
            initialY: 0,
            pointerEvents: "auto" as const,
        },
        {
            ref: textRef2,
            urdu: "ہمارا سفر",
            title: "The Sound",
            body: "Raw Pakistani roots meet global cinematic production. This is our ritual, our journey.",
            initialOpacity: 0,
            initialY: 50,
            pointerEvents: "none" as const,
        },
        {
            ref: textRef3,
            urdu: "روح کا سکون",
            title: "The Essence",
            body: "Music that doesn't just play; it vibrates. Hamara maqsad sirf mauseeqi nahi, rooh tak pohanchna hai.",
            initialOpacity: 0,
            initialY: 50,
            pointerEvents: "none" as const,
        },
    ];

    return (
        <section ref={containerRef} className="relative h-screen bg-[#0E0E12] px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden">
            {/* Cinematic Particles Backdrop - Optimized with Gradient */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-1000"
                style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(200, 155, 60, 0.08) 0%, rgba(14, 14, 18, 0) 70%)"
                }}
            >
                <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '8s', background: 'radial-gradient(circle, rgba(200, 155, 60, 0.15) 0%, transparent 60%)' }} />
                <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s', background: 'radial-gradient(circle, rgba(200, 155, 60, 0.1) 0%, transparent 60%)' }} />
            </div>

            <div className="relative z-10 max-w-5xl w-full text-center h-full flex items-center justify-center">
                {narrative.map((item, index) => (
                    <div
                        key={index}
                        ref={item.ref}
                        style={{
                            opacity: item.initialOpacity,
                            transform: `translateY(${item.initialY}px)`,
                            pointerEvents: item.pointerEvents,
                            willChange: "transform, opacity",
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                    >
                        <div className="space-y-12 max-w-3xl px-8 py-20 rounded-[2rem] bg-black/10 backdrop-blur-[4px] border border-white/5 transition-all duration-700 hover:border-nomad-gold/10">
                            <div className="space-y-8">
                                <h2 className="text-7xl md:text-9xl font-heading text-nomad-gold/90 mb-4 leading-tight drop-shadow-[0_0_30px_rgba(200,155,60,0.1)] hover-glow-white cursor-none" dir="rtl">
                                    {item.urdu}
                                </h2>
                            </div>

                            <div className="space-y-6 pt-4">
                                <h3 className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-white/30 font-body hover-glow-gold cursor-none">
                                    {item.title}
                                </h3>
                                <p className="text-xl md:text-4xl text-white/80 font-heading tracking-wide italic leading-relaxed transition-colors duration-700 hover-glow-gold cursor-none">
                                    {item.body}
                                </p>
                            </div>
                            <div className="w-24 h-[1px] bg-nomad-gold/20 mx-auto mt-12" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default NomadSpirit;
