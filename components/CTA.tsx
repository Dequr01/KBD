"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 bg-secondary-bg overflow-hidden">
      {/* Background Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nomad-gold/15 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto glass border border-nomad-gold/30 p-12 md:p-24 relative z-10 text-center space-y-12">
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-heading tracking-widest text-nomad-gold uppercase"
          >
            Join Us on Our Journey
          </motion.h2>
          <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto" />
          <p className="max-w-xl mx-auto text-lg md:text-xl text-text-secondary leading-relaxed tracking-wide font-body italic">
            "We invite passionate collaborators and experienced managers to help Khanabadoosh reach new heights. Let's connect our soulful music with the world."
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-12">
          <a
            href="https://wa.me/923164462282"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-12 py-5 glass border border-nomad-gold/30 text-nomad-gold uppercase tracking-[0.2em] text-sm hover:border-nomad-gold hover:bg-nomad-gold hover:text-background transition-all duration-500 cursor-pointer flex items-center justify-center gap-3 group"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            WhatsApp
          </a>
          <a
            href="mailto:official.khanabadoosh@gmail.com"
            className="w-full md:w-auto px-12 py-5 glass border border-crimson/30 text-crimson uppercase tracking-[0.2em] text-sm hover:border-crimson hover:bg-crimson hover:text-background transition-all duration-500 cursor-pointer flex items-center justify-center gap-3 group"
          >
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
            Send an Email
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

      <footer className="mt-24 text-center">
        <p className="text-[10px] uppercase tracking-[0.6em] text-fog-silver/40">
          © 2026 KHANABADOOSH. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </section>
  );
};

export default CTA;
