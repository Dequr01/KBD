"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const milestones = [
    {
      title: "Creative Flux",
      urdu: "تخلیقی بہاؤ",
      roman: "Takhleeqi Bahao",
      content:
        "One song finalized, another recorded, and several in the nomadic production pipeline, showcasing our continuous flow.",
    },
    {
      title: "Live Rituals",
      urdu: "براہِ راست تقریبات",
      roman: "Baraye Rast Taqreebat",
      content:
        'Building stage aura through Battle of the Bands and independent gigs across the city, connecting soul to soul.',
    },
    {
      title: "The Backbone",
      urdu: "بنیادی ستون",
      roman: "Bunyadi Sutoon",
      content:
        "Defined internal tribe roles—management, production, and social storytelling—ensuring an anchored nomadic spirit.",
    },
    {
      title: "Ascension",
      urdu: "بلندی کا سفر",
      roman: "Bulandi ka Safar",
      content:
        "Staking our claim in the indie landscape, driven by raw talent, shared vision, and deep strategic roots.",
    },
  ];

  return (
    <section id="journey" className="relative py-32 px-6 md:px-12 bg-[#0E0E12] overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-32 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-lg font-heading text-nomad-gold mb-2"
            dir="rtl"
          >
            ہمارا سفر
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
          >
            The Journey
          </motion.h2>
          <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none">
            Evolution of Spirit
          </h3>
          <div className="w-24 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
        </div>

        <div ref={containerRef} className="relative mt-20">
          {/* Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/5" />
          <motion.div
            style={{ scaleY: pathLength, originY: 0 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-nomad-gold/40 z-10"
          />

          <div className="space-y-48">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex items-center justify-between w-full ${index % 2 === 0 ? "flex-row-reverse" : "flex-row"
                  }`}
              >
                {/* Content Card */}
                <div className="w-[42%] space-y-6">
                  <div className="space-y-1">
                    <h4 className="text-xl font-heading text-nomad-gold/60 mb-1" dir="rtl">
                      {milestone.urdu}
                    </h4>
                    <p className="text-[9px] text-nomad-gold/30 lowercase tracking-[0.3em] font-body opacity-60">
                      {milestone.roman}
                    </p>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-white/90 uppercase">
                    {milestone.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed tracking-wide font-body text-sm md:text-base italic font-light">
                    {milestone.content}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#0E0E12] border border-nomad-gold/50 z-20 shadow-[0_0_20px_rgba(200,155,60,0.2)]" />

                {/* Spacer */}
                <div className="w-[42%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
