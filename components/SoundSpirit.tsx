"use client";

import { motion } from "framer-motion";
import GlassCard from "./motion/GlassCard";

const SoundSpirit = () => {
  const cards = [
    {
      title: "The Mission",
      urduTitle: "ہمارا پیغام",
      description: "Music that connects souls, transcending borders and finding home in every heart.",
      icon: "✨",
    },
    {
      title: "The Sound",
      urduTitle: "صدا",
      description: "A blend of raw energy and digital grace. Modern Pakistani indie with a cinematic pulse.",
      icon: "🎸",
    },
    {
      title: "The Spirit",
      urduTitle: "روح",
      description: "Atmospheric, spiritual, and forever in motion. We are the architects of nomadic sound.",
      icon: "🌌",
    },
    {
      title: "The Craft",
      urduTitle: "ہنر",
      description: "Precision in production, passion in performance. Every note is a step on this journey.",
      icon: "🎶",
    },
  ];

  return (
    <section id="sound-spirit" className="relative py-32 px-6 md:px-12 bg-[#0E0E12] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32 space-y-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-nomad-gold/60 font-heading text-xl md:text-3xl mb-2 hover-glow-white"
            dir="rtl"
          >
            آواز اور روح
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/40 hover-glow-white"
          >
            Sound & Essence
          </motion.h2>
          <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none hover-glow-gold">
            Our Soundscape
          </h3>
          <div className="w-24 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <GlassCard
              key={index}
              className="h-full group hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-nomad-gold/20 text-nomad-gold/60 text-[10px] uppercase font-body mb-8 hover-glow-white">
                0{index + 1}
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-heading text-nomad-gold/80 hover-glow-white" dir="rtl">
                    {card.urduTitle}
                  </h4>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-heading tracking-widest text-white/90 uppercase group-hover:text-nomad-gold transition-colors duration-500 hover-glow-gold">
                    {card.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-nomad-gold/20" />
                </div>
                <p className="text-white/40 leading-relaxed tracking-wide font-body text-sm italic font-light group-hover:text-white/60 transition-colors duration-500 hover-glow-gold">
                  {card.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoundSpirit;

