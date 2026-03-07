import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export const ANIM_CONFIG = {
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.1,
};

export const transitionPageIn = () => {
    return gsap.timeline()
        .from("body", { opacity: 0, duration: 0.5 })
        .from(".hero-content > *", {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power4.out",
        });
};
