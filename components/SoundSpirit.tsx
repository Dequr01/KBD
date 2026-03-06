"use client";

import { motion } from "framer-motion";
import GlassCard from "./motion/GlassCard";

const SoundSpirit = () => {
  const cards = [
    {
      title: "Our Mission",
      urduTitle: "ہمارا مقصد",
      content: "To create a sonic sanctuary where every note acts as a bridge between the physical and the infinite.",
    },
    {
      title: "The Vibe",
      urduTitle: "فضا",
      content: "Dark cinematic textures blended with slow ambient motion and nomadic symbolism.",
    },
    {
      title: "Influences",
      urduTitle: "اثرات",
      content: "Indie rock foundations meeting emotional storytelling and modern electronic pulses.",
    },
    {
      title: "Our Sound",
      urduTitle: "ہماری آواز",
      content: "A hauntingly beautiful fusion of raw instrumental energy and ethereal production.",
    },
  ];

  return (
    <section id="sound-spirit" className="relative py-32 px-6 md:px-12 bg-[#0E0E12] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-lg font-heading text-nomad-gold mb-2"
            dir="rtl"
          >
            آواز اور روح
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
          >
            The Sound
          </motion.h2>
          <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none">
            Identity & Essence
          </h3>
          <div className="w-24 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <GlassCard
              key={index}
              className="h-full"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-nomad-gold/20 text-nomad-gold/60 text-[10px] uppercase font-body mb-8">
                0{index + 1}
              </div>
              <h4 className="text-xl font-heading text-nomad-gold/60 mb-1" dir="rtl">
                {card.urduTitle}
              </h4>
              <h3 className="text-lg md:text-2xl font-heading tracking-widest text-nomad-gold uppercase mb-6">
                {card.title}
              </h3>
              <p className="text-white/40 leading-relaxed tracking-wide font-body text-[13px] italic font-light">
                {card.content}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoundSpirit;

