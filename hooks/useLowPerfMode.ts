"use client";

import { useState, useEffect } from "react";

export const useLowPerfMode = () => {
    const [isLowPerf, setIsLowPerf] = useState(false);

    useEffect(() => {
        // Check localStorage preference
        const savedPref = localStorage.getItem("kbd-low-perf");
        if (savedPref === "true") {
            setIsLowPerf(true);
            return;
        }

        // Heuristics:
        // Note: Brave masks deviceMemory as a low value (privacy protection).
        // We NEVER use deviceMemory alone to gate 3D — only combined with mobile+cores.
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        const cores = navigator.hardwareConcurrency || 4;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Only disable 3D for genuine low-power devices (mobile with < 4 cores) or explicit reduced motion
        if (prefersReducedMotion || (isMobile && cores < 4)) {
            setIsLowPerf(true);
        }
    }, []);

    const toggleLowPerf = () => {
        const newValue = !isLowPerf;
        setIsLowPerf(newValue);
        localStorage.setItem("kbd-low-perf", String(newValue));
    };

    return { isLowPerf, toggleLowPerf };
};
