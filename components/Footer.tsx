"use client";

import { useLowPerfMode } from "@/hooks/useLowPerfMode";
import { motion } from "framer-motion";

const Footer = () => {
    const { isLowPerf, toggleLowPerf } = useLowPerfMode();

    return (
        <footer className="relative py-12 px-6 border-t border-white/5 bg-[#0E0E12] text-fog-silver/60">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-sm">
                <div className="flex flex-col gap-2">
                    <p className="font-heading tracking-widest text-nomad-gold/80">KHANABADOOSH</p>
                    <p>&copy; 2026. Music for the Soul.</p>
                </div>

                <div className="flex items-center gap-8">
                    <button
                        onClick={toggleLowPerf}
                        className={`transition-colors hover:text-nomad-gold flex items-center gap-2 ${isLowPerf ? 'text-nomad-gold' : ''}`}
                    >
                        <div className={`w-3 h-3 rounded-full border border-nomad-gold/50 ${isLowPerf ? 'bg-nomad-gold' : ''}`} />
                        {isLowPerf ? 'High Performance Mode (OFF)' : 'Low Performance Mode (OFF)'}
                    </button>

                    <button
                        className="transition-colors hover:text-nomad-gold"
                        onClick={() => {
                            // This would ideally toggle a motion context, but for now it's a visual placeholder 
                            // as R3F/Framer already respect prefers-reduced-motion where possible.
                            alert("Motion reduction is handled automatically via system settings and Low Performance Mode.");
                        }}
                    >
                        Reduce Motion
                    </button>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="hover:text-nomad-gold transition-colors italic">Instagram</a>
                    <a href="#" className="hover:text-nomad-gold transition-colors italic">Spotify</a>
                    <a href="#" className="hover:text-nomad-gold transition-colors italic">YouTube</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
