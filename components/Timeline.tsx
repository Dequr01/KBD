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
      title: "Creative Output",
      content:
        "One song completed, another recorded, and two more currently in the production pipeline, showcasing our continuous creative flow.",
    },
    {
      title: "Live Performance",
      content:
        'Already making waves with one "Battle of the Bands" appearance and two successful independent gigs, building our stage presence.',
    },
    {
      title: "Band Infrastructure",
      content:
        "Established clear internal roles for management, musical direction, social media, and show coordination, ensuring smooth operations.",
    },
    {
      title: "Growing Momentum",
      content:
        "Building a solid foundation for future success, driven by talent, dedication, and strategic planning.",
    },
  ];

  return (
    <section id="journey" className="relative py-32 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading tracking-widest text-nomad-gold uppercase"
          >
            The Journey So Far
          </motion.h2>
          <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto" />
        </div>

        <div ref={containerRef} className="relative mt-20">
          {/* Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-nomad-gold/10" />
          <motion.div
            style={{ scaleY: pathLength, originY: 0 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-nomad-gold/60 z-10"
          />

          <div className="space-y-32">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex items-center justify-between w-full ${
                  index % 2 === 0 ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Content Card */}
                <div className="w-[45%] space-y-4">
                  <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-text-primary uppercase">
                    {milestone.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed tracking-wide font-body text-sm md:text-base italic">
                    {milestone.content}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-nomad-gold z-20 shadow-[0_0_15px_rgba(200,155,60,0.5)]" />

                {/* Spacer */}
                <div className="w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
