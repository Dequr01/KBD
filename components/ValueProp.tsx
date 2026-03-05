"use client";

import { motion } from "framer-motion";
import { Music, Users, TrendingUp } from "lucide-react";

const ValueProp = () => {
  const props = [
    {
      title: "Distinctive Sound",
      content:
        "A compelling blend of Indie Rock, Pop Rock, and contemporary grooves that sets us apart in the music scene.",
      icon: Music,
    },
    {
      title: "Strong Member Portfolios",
      content:
        "Our band members bring professionalism, drive, and diverse talents, demonstrating a commitment to excellence.",
      icon: Users,
    },
    {
      title: "Commitment to Growth",
      content:
        "Dedicated to continuous innovation, artistic development, and fostering authentic connections with our growing fan base.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="value-prop" className="relative py-24 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading tracking-widest text-nomad-gold uppercase"
          >
            Why Khanabadoosh?
          </motion.h2>
          <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto" />
          <p className="text-text-secondary mt-6 font-body tracking-[0.2em] uppercase text-sm">
            Our Unique Value Proposition
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {props.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col items-center text-center space-y-8 group transition-all duration-700 hover:scale-110"
            >
              <div className="w-20 h-20 rounded-full glass flex items-center justify-center text-nomad-gold group-hover:bg-nomad-gold group-hover:text-background transition-all duration-700">
                <prop.icon size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-heading tracking-widest text-text-primary uppercase group-hover:text-nomad-gold transition-colors duration-700">
                {prop.title}
              </h3>
              <p className="text-text-secondary leading-relaxed tracking-wide font-body text-sm md:text-base italic max-w-xs">
                {prop.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
