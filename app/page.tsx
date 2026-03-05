"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SoundSpirit from "@/components/SoundSpirit";
import MeetTheBand from "@/components/BandMember";
import Timeline from "@/components/Timeline";
import Vision from "@/components/Vision";
import ValueProp from "@/components/ValueProp";
import CTA from "@/components/CTA";
import CustomCursor from "@/components/CustomCursor";
import AudioToggle from "@/components/AudioToggle";
import ScrollIndicator from "@/components/ScrollIndicator";

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-12"
    >
      <div className="relative">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "1em" }}
          animate={{ opacity: 1, letterSpacing: "2em" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-heading text-nomad-gold uppercase tracking-[2em] mr-[-2em]"
        >
          KHANABADOOSH
        </motion.h1>
      </div>
      <div className="w-48 h-[1px] bg-nomad-gold/20 overflow-hidden relative">
        <motion.div
          initial={{ left: "-100%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 bottom-0 w-1/2 bg-nomad-gold/60 blur-[4px]"
        />
      </div>
      <p className="text-[10px] uppercase tracking-[0.4em] text-fog-silver/40">
        Aligning the Soul...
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
    <main className="relative bg-background">
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <ScrollIndicator />
      <CustomCursor />
      <AudioToggle />
      <Navbar />
      
      <div className={isLoading ? "h-screen overflow-hidden" : ""}>
        <Hero />
        <SoundSpirit />
        <MeetTheBand />
        <Timeline />
        <Vision />
        <ValueProp />
        <CTA />
      </div>
    </main>
  );
}
