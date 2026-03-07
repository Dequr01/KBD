"use client";

import { motion } from "framer-motion";
import GlassCard from "./motion/GlassCard";

const SoundSpirit = () => {
  const cards = [
    {
      title: "Our Mission",
      urduTitle: "ہمارا مقصد",
      roman: "Hamara Maqsad",
      description: "Fostering authentic connections through soulful, contemporary music.",
      icon: "✨",
    },
    {
      title: "The Sound",
      urduTitle: "آواز",
      roman: "Awaaz",
      description: "A compelling blend of Indie Rock, Pop, and contemporary grooves.",
      icon: "🎸",
    },
    {
      title: "The Vibe",
      urduTitle: "فضا",
      roman: "Fiza",
      description: "Atmospheric, spiritual, and cinematically nomadic.",
      icon: "🌌",
    },
    {
      title: "Our Sound", // This was "Our Sound" in the original, but the instruction snippet had it as an orphaned object. Re-integrating it as the fourth card.
      urduTitle: "ہماری آواز",
      roman: "Hamari Awaaz", // Added roman for this card
      description: "A hauntingly beautiful fusion of raw instrumental energy and ethereal production.", // Renamed 'content' to 'description' for consistency
      icon: "🎶", // Added an icon for consistency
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
            className="text-nomad-gold/60 font-heading text-xl mb-2"
            dir="rtl"
          >
            آواز اور روح
          </motion.h2>
          <p className="text-[10px] text-nomad-gold/30 lowercase tracking-[0.8em] font-body opacity-60 pb-4">
            Rooh aur Awaaz
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
          >
            The Sound & Spirit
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
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-nomad-gold/60 font-heading text-lg" dir="rtl">
                    {card.urduTitle}
                  </p>
                  <p className="text-[9px] text-nomad-gold/30 lowercase tracking-[0.3em] font-body opacity-60">
                    {card.roman}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-heading tracking-widest text-white/90 uppercase">
                    {card.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-nomad-gold/20" />
                </div>
                <p className="text-white/40 leading-relaxed tracking-wide font-body text-sm italic font-light">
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

