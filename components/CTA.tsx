"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 bg-[#0E0E12] overflow-hidden">
      {/* Background Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nomad-gold/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-16">
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-lg font-heading text-nomad-gold mb-2"
            dir="rtl"
          >
            ہم سے رابطہ کریں
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
          >
            The Connection
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-9xl font-heading tracking-widest text-white/95 uppercase leading-none"
          >
            Join the Journey
          </motion.h3>
          <motion.h3
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 2 }}
            className="text-4xl md:text-7xl font-heading text-nomad-gold/80 pt-4"
            dir="rtl"
          >
            سفر کا حصہ بنیں
          </motion.h3>
          <div className="w-16 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/40 leading-relaxed tracking-wide font-heading italic font-light pt-8">
            "We invite seekers, collaborators, and visionary anchors to help the nomadic spirit resonate across the physical world. Let us weave music together."
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 pt-12">
          <a
            href="https://wa.me/923164462282"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-16 py-8 overflow-hidden transition-all duration-700 flex flex-col items-center gap-2"
          >
            <div className="absolute inset-0 border border-nomad-gold/10 group-hover:border-nomad-gold/40 transition-colors" />
            <span className="relative z-10 flex items-center gap-4 text-nomad-gold/60 group-hover:text-nomad-gold uppercase tracking-[0.4em] text-[10px] transition-all duration-500">
              <MessageCircle size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
              WhatsApp
            </span>
            <span className="relative z-10 text-[9px] text-nomad-gold/0 group-hover:text-nomad-gold/40 transition-all duration-700" dir="rtl">
              واٹس ایپ پر رابطہ کریں
            </span>
          </a>
          <a
            href="mailto:official.khanabadoosh@gmail.com"
            className="group relative px-16 py-8 overflow-hidden transition-all duration-700 flex flex-col items-center gap-2"
          >
            <div className="absolute inset-0 border border-white/5 group-hover:border-white/20 transition-colors" />
            <span className="relative z-10 flex items-center gap-4 text-white/30 group-hover:text-white/60 uppercase tracking-[0.4em] text-[10px] transition-all duration-500">
              <Mail size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
              Email the Tribe
            </span>
            <span className="relative z-10 text-[9px] text-white/0 group-hover:text-white/30 transition-all duration-700" dir="rtl">
              ای میل بھیجیں
            </span>
          </a>
        </div>
        <div className="pt-16 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.4em] text-fog-silver/60">
            Contact Information
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-text-secondary font-body text-sm tracking-widest">
            <span className="hover:text-nomad-gold transition-colors">+92 316 4462282</span>
            <span className="w-1 h-1 bg-nomad-gold rounded-full hidden md:block" />
            <span className="hover:text-nomad-gold transition-colors">official.khanabadoosh@gmail.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
