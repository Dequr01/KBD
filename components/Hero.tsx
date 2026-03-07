"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import PrismScene from "./motion/PrismScene";
import { useLowPerfMode } from "@/hooks/useLowPerfMode";

const Hero = () => {
  const { isLowPerf } = useLowPerfMode();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 2,
        ease: "power4.out",
        delay: 0.5,
      });

      gsap.from(".hero-btn", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        delay: 1.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0E0E12]"
    >
      {/* 3D Scene / Fallback */}
      {!isLowPerf ? (
        <PrismScene />
      ) : (
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0E0E12] via-[#1C1C25] to-[#2A1F2F] opacity-50" />
      )}

      {/* Global Vignette */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(14,14,18,0.4)_70%,rgba(14,14,18,0.8)_100%)]" />

      <div className="relative z-10 max-w-6xl w-full text-center px-6">
        <div ref={contentRef} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1.5 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-9xl font-heading tracking-widest text-white/95 uppercase leading-none select-none drop-shadow-[0_0_30px_rgba(200,155,60,0.15)]">
              خانہ بدوش
            </h1>
            <div className="flex flex-col items-center gap-2">
              <h2 className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-nomad-gold/80 font-body select-none">
                KHANABADOOSH
              </h2>
              <div className="w-12 h-[1px] bg-nomad-gold/40 my-2" />
              <p className="text-[10px] md:text-xs text-nomad-gold/60 uppercase tracking-[0.4em] font-body select-none">
                Rooh ka Safar &bull; Rooh ka Sound
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="max-w-xl mx-auto space-y-6"
          >
            <p className="text-sm md:text-lg text-white/50 font-heading tracking-widest uppercase leading-relaxed">
              Music for the soul that has no fixed abode.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 2 }}
            className="flex flex-col items-center justify-center pt-20"
          >
            <button
              onClick={() => document.getElementById("nomad-spirit")?.scrollIntoView({ behavior: "smooth" })}
              className="hero-btn group relative px-20 py-5 overflow-hidden transition-all duration-700"
            >
              <div className="absolute inset-0 border border-nomad-gold/20 group-hover:border-nomad-gold/50 transition-colors" />
              <div className="absolute inset-0 bg-nomad-gold scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-700 ease-[0.22, 1, 0.36, 1] opacity-[0.03]" />
              <span className="relative z-10 text-nomad-gold/60 group-hover:text-nomad-gold uppercase tracking-[0.5em] text-[10px] transition-all duration-500">
                Enter the Soundscape
              </span>
            </button>
          </motion.div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-3 text-fog-silver/40"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-body">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-nomad-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

