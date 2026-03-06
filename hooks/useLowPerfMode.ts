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
        // 1. Device memory < 4GB (if supported)
        // 2. Hardware concurrency < 4
        // 3. User preference for reduced motion
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        const memory = (navigator as any).deviceMemory || 8;
        const cores = navigator.hardwareConcurrency || 4;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (memory < 4 || cores < 4 || prefersReducedMotion || (isMobile && memory < 6)) {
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
