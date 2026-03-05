"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sound & Spirit", href: "#sound-spirit" },
    { name: "Meet the Band", href: "#meet-the-band" },
    { name: "Journey", href: "#journey" },
    { name: "Vision", href: "#vision" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[60] px-6 md:px-12 py-6 transition-all duration-300 ${
        isScrolled ? "glass border-b border-nomad-gold/20 py-4" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl md:text-3xl font-heading tracking-widest text-nomad-gold">
          KHANABADOOSH
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-text-secondary hover:text-nomad-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          {/* Mobile menu toggle would go here */}
          <div className="w-6 h-0.5 bg-nomad-gold mb-1.5" />
          <div className="w-6 h-0.5 bg-nomad-gold mb-1.5" />
          <div className="w-4 h-0.5 bg-nomad-gold" />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
