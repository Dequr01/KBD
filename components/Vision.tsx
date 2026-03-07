"use client";

import { motion } from "framer-motion";

const Vision = () => {
  const phases = [
    {
      title: "Debut Phase",
      urduTitle: "آغاز",
      romanTitle: "Aaghaz",
      content:
        'Manifesting our signature sonic landscape through a debut collection that anchors the nomadic spirit in digital archives.',
    },
    {
      title: "Touring Phase",
      urduTitle: "سفرِ موسیقی",
      romanTitle: "Safar-e-Mauseeqi",
      content:
        "Extending the nomadic borders. Bringing our sound ceremonies to platforms across Pakistan, the UK, and Canada.",
    },
    {
      title: "Global Phase",
      urduTitle: "عالمی پہچان",
      romanTitle: "Alami Pehchan",
      content:
        "Building a borderless sanctuary. Establishing Khanabadoosh as a global heartbeat for those who find home in music.",
    },
  ];

  return (
    <section id="vision" className="relative py-32 px-6 md:px-12 bg-[#0E0E12] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-lg font-heading text-nomad-gold mb-2"
            dir="rtl"
          >
            مستقبل کا وژن
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
          >
            The Future
          </motion.h2>
          <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none">
            Vision for the Tribe
          </h3>
          <div className="w-24 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, -15, 0] }}
              transition={{
                opacity: { duration: 1.5, delay: index * 0.2 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }
              }}
              className="glass p-12 border border-nomad-gold/5 space-y-8 flex flex-col items-center text-center group transition-all duration-700 hover:border-nomad-gold/20"
            >
              <div className="text-[10px] font-body text-nomad-gold/40 uppercase tracking-[0.4em]">
                0{index + 1}
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-heading text-nomad-gold/60" dir="rtl">
                  {phase.urduTitle}
                </h4>
                <p className="text-[9px] text-nomad-gold/30 lowercase tracking-[0.3em] font-body opacity-60">
                  {phase.romanTitle}
                </p>
              </div>
              <h3 className="text-lg md:text-3xl font-heading tracking-widest text-white/90 uppercase group-hover:text-nomad-gold transition-colors duration-700 leading-tight">
                {phase.title}
              </h3>
              <p className="text-white/40 leading-relaxed tracking-wide font-body text-[13px] italic font-light">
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
