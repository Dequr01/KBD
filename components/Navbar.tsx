"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "THE TRIBE", urdu: "ہمارا ٹولہ", href: "#meet-the-band" },
    { name: "AMBIENCE", urdu: "آواز اور روح", href: "#nomad-spirit" },
    { name: "CONTACT", urdu: "رابطہ", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className={`fixed top-0 left-0 right-0 z-[70] px-8 md:px-16 py-8 transition-all duration-500 ${isScrolled ? "bg-[#0E0E12]/90 backdrop-blur-md py-6 border-b border-white/5" : "bg-transparent"
          }`}
      >
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <Link href="/" className="group flex flex-col items-start gap-1">
            <span className="text-[10px] md:text-sm font-heading tracking-[0.5em] text-nomad-gold uppercase group-hover:tracking-[0.6em] transition-all duration-500">
              KHANABADOOSH
            </span>
            <span className="text-[8px] md:text-[10px] font-heading text-nomad-gold/40" dir="rtl">
              خانابادوش
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-16">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group flex flex-col items-center gap-1"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] text-fog-silver group-hover:text-nomad-gold transition-colors duration-300">
                  {link.name}
                </span>
                <span className="text-[9px] text-nomad-gold/0 group-hover:text-nomad-gold/60 transition-all duration-500" dir="rtl">
                  {link.urdu}
                </span>
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 cursor-pointer z-[80]"
          >
            <motion.div
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1px] bg-nomad-gold"
            />
            <motion.div
              animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1px] bg-nomad-gold"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[65] bg-[#0E0E12] flex flex-col items-center justify-center gap-12"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex flex-col items-center gap-4"
              >
                <span className="text-3xl font-heading tracking-[0.4em] text-white/90">
                  {link.name}
                </span>
                <span className="text-xl font-heading text-nomad-gold/60" dir="rtl">
                  {link.urdu}
                </span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

