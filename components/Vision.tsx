"use client";

import { motion } from "framer-motion";

const Vision = () => {
  const phases = [
    {
      phase: "Phase 1",
      title: "Debut & Community",
      content:
        'Release our debut album and cultivate a loyal "cult community" of fans who resonate with our unique sound and message.',
    },
    {
      phase: "Phase 2",
      title: "Nationwide & International Tours",
      content:
        "Embark on extensive nationwide tours, followed by strategic international tours targeting key markets like the UK and Canada.",
    },
    {
      phase: "Phase 3",
      title: "Global Domination",
      content:
        "Achieve global recognition through physical media releases (Vinyl/CDs), diverse merchandise, and a sustainable, thriving career in music.",
    },
  ];

  return (
    <section id="vision" className="relative py-24 px-6 md:px-12 bg-secondary-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading tracking-widest text-nomad-gold uppercase"
          >
            The Five-Year Vision
          </motion.h2>
          <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto" />
          <p className="text-text-secondary mt-6 font-body tracking-[0.2em] uppercase text-sm">
            Our Path to Global Impact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass p-12 space-y-8 flex flex-col items-center text-center group transition-all duration-700 hover:-translate-y-4"
            >
              <div className="text-sm font-body text-nomad-gold/60 uppercase tracking-[0.4em]">
                {phase.phase}
              </div>
              <div className="w-12 h-[1px] bg-nomad-gold/20 group-hover:bg-nomad-gold/60 group-hover:w-24 transition-all duration-700" />
              <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-text-primary uppercase group-hover:text-nomad-gold transition-colors duration-700">
                {phase.title}
              </h3>
              <p className="text-text-secondary leading-relaxed tracking-wide font-body text-sm md:text-base italic">
                {phase.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
