"use client";

import { motion } from "framer-motion";

const SoundSpirit = () => {
  const cards = [
    {
      title: "Our Mission",
      content:
        "To spread love, care, and the energy to stand up again through music that offers hope and introspection. We believe in the healing power of sound.",
    },
    {
      title: "The Vibe",
      content:
        'A dynamic blend of Indie Rock, Pop Rock, and contemporary "Gen-Z style" grooves that resonate with diverse audiences.',
    },
    {
      title: "Collective Influences",
      content:
        "Inspired by legends like Strings, the electronic innovation of Daft Punk, the raw emotion of Linkin Park, and the ethereal soundscapes of EP.",
    },
    {
      title: "Our Name Meaning",
      content:
        "Meaning \"Nomad\" or \"one without a fixed home,\" it symbolizes our members' shared journeys and our music's ability to transcend boundaries.",
    },
  ];

  return (
    <section id="sound-spirit" className="relative py-24 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading tracking-widest text-nomad-gold uppercase"
          >
            The Sound & Spirit
          </motion.h2>
          <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="glass p-8 space-y-4 group transition-all duration-500 hover:scale-105"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-nomad-gold/40 text-nomad-gold text-lg font-heading mb-4 group-hover:bg-nomad-gold/10 transition-colors">
                {index + 1}
              </div>
              <h3 className="text-xl md:text-2xl font-heading tracking-wider text-text-primary">
                {card.title}
              </h3>
              <p className="text-text-secondary leading-relaxed tracking-wide font-body text-sm md:text-base">
                {card.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoundSpirit;
