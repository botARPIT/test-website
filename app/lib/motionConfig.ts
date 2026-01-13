import { Variants } from "framer-motion";

// Global motion configuration
export const TRANSITION_EASE = [0.25, 0.4, 0.55, 1] as const; // Custom Cubic Bezier if needed, or standard strings
export const DURATION_FAST = 0.3;
export const DURATION_NORMAL = 0.5;
export const DURATION_SLOW = 0.8;

// Shared Variants
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: DURATION_NORMAL,
            ease: "easeOut"
        }
    },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: DURATION_NORMAL,
            ease: "easeOut"
        }
    },
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

export const lineReveal: Variants = {
    hidden: { scaleX: 0, originX: 0 },
    visible: {
        scaleX: 1,
        transition: {
            duration: DURATION_SLOW,
            ease: "easeOut",
            delay: 0.2
        }
    },
};
// Custom Fluid Spring for "Silky" feel - Less heavy, more reactive
export const springTransition = {
    type: "spring",
    stiffness: 70,  // Lower stiffness = softer
    damping: 12,    // Lower damping = subtle organic finish (micro-bounce permissible)
    mass: 1         // Standard mass
} as const;

export const hoverInteraction = {
    scale: 1.02,
    y: -2,
    transition: {
        ...springTransition,
        delay: 0.05 // Tiny delay for intention (hysteresis)
    }
};

export const hoverShadow = "0 12px 30px -10px rgba(0, 0, 0, 0.1)"; // CSS shadow value to transition to
