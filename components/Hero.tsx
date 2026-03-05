"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-24 px-6">
      {/* Slow Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nomad-gold/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-crimson/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl w-full text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="text-6xl md:text-9xl font-heading tracking-[0.2em] md:tracking-[0.4em] uppercase text-nomad-gold drop-shadow-[0_0_15px_rgba(200,155,60,0.3)]">
            KHANABADOOSH
          </h1>
          <p className="text-xl md:text-3xl font-heading tracking-widest text-text-primary/90 italic">
            Music for the Soul That Has No Fixed Abode
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="space-y-12"
        >
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary leading-relaxed tracking-wide font-body">
            A journey through sound, unity, and healing.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button
              onClick={() => document.getElementById("sound-spirit")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-4 glass border border-nomad-gold/30 text-nomad-gold uppercase tracking-[0.2em] text-sm hover:border-nomad-gold hover:bg-nomad-gold hover:text-background transition-all duration-500 cursor-pointer"
            >
              Explore Our Sound
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-4 glass border border-crimson/30 text-crimson uppercase tracking-[0.2em] text-sm hover:border-crimson hover:bg-crimson hover:text-background transition-all duration-500 cursor-pointer"
            >
              Join the Journey
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-2 text-fog-silver/60"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
