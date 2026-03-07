"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SoundSpirit from "@/components/SoundSpirit";
import MeetTheBand from "@/components/BandMember";
import Timeline from "@/components/Timeline";
import Vision from "@/components/Vision";
import CTA from "@/components/CTA";
import CustomCursor from "@/components/CustomCursor";
import AudioToggle from "@/components/AudioToggle";
import ScrollIndicator from "@/components/ScrollIndicator";
import Footer from "@/components/Footer";
import NomadSpirit from "@/components/NomadSpirit";

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#0E0E12] flex flex-col items-center justify-center gap-12 px-4"
    >
      <div className="relative w-full text-center">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "1em" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-xl md:text-5xl font-heading text-nomad-gold uppercase tracking-[1em] mr-[-1em] whitespace-nowrap"
        >
          KHANABADOOSH
        </motion.h1>
      </div>
      <div className="w-32 md:w-48 h-[1px] bg-nomad-gold/20 overflow-hidden relative">
        <motion.div
          initial={{ left: "-100%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 bottom-0 w-1/2 bg-nomad-gold/60 blur-[4px]"
        />
      </div>
      <p className="text-[10px] uppercase tracking-[0.4em] text-fog-silver/40 px-6 text-center">
        sannaton ki guftugu...
      </p>
    </motion.div>
  );
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-[#0E0E12]">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <ScrollIndicator />
      <CustomCursor />
      {/* <AudioToggle /> */}
      <Navbar />

      <div className={isLoading ? "h-screen overflow-hidden" : ""}>
        <Hero />
        <div id="nomad-spirit">
          <NomadSpirit />
        </div>
        <SoundSpirit />
        <MeetTheBand />
        <Timeline />
        <Vision />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
