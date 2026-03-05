"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const ScrollIndicator = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-nomad-gold/80 origin-left z-[100] shadow-[0_0_10px_rgba(200,155,60,0.5)]"
    />
  );
};

export default ScrollIndicator;
