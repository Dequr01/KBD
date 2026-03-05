"use client";

import { useState, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AudioToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-12 left-6 md:left-12 z-[70] flex flex-col items-center gap-4">
      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Static placeholder
      />
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleAudio}
        className="w-12 h-12 glass rounded-full flex items-center justify-center text-nomad-gold border border-nomad-gold/30 hover:border-nomad-gold transition-colors group relative"
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="playing"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.3 }}
            >
              <Volume2 size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="muted"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.3 }}
            >
              <VolumeX size={20} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Animated Sound Waves when playing */}
        {isPlaying && (
          <div className="absolute -top-10 flex gap-[2px] h-6 items-end">
             {[1, 2, 3, 4].map(i => (
               <motion.div
                 key={i}
                 animate={{ height: [4, 16, 8, 20, 4] }}
                 transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                 className="w-[2px] bg-nomad-gold/60"
               />
             ))}
          </div>
        )}
      </motion.button>
      
      <span className="text-[8px] uppercase tracking-[0.4em] text-fog-silver/60 vertical-text origin-center -rotate-90 md:rotate-0 md:mb-8">
        Ambient Sound
      </span>
    </div>
  );
};

export default AudioToggle;
