"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { lineReveal, fadeInUp } from "../lib/motionConfig";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-48 lg:pb-32 bg-background">
      <div className="container-enterprise">
        <div className="max-w-4xl flex flex-col gap-8 relative">
          
          {/* Animated Accent Line - Secondary Motion */}
          <motion.div 
            variants={lineReveal}
            initial="hidden"
            animate="visible"
            className="h-1 w-20 bg-primary absolute -top-6 left-0"
          />

          {/* Tagline / trusted signal - Static LCP Safe */}
          <span className="text-sm font-semibold tracking-wider text-primary uppercase">
            Unified Global Payments
          </span>

          {/* Headline - Static LCP Safe - NO ANIMATION */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary leading-[0.95] md:leading-[0.9]">
            Built for <br />
            performance.
          </h1>

          {/* Subheadline and CTA Container - Defer animation to secondary elements */}
          <motion.div 
            variants={fadeInUp} 
            initial="hidden" 
            animate="visible"
            className="flex flex-col md:flex-row md:items-start gap-8 md:gap-16 pt-4"
          >
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              The modular payments platform designed for enterprise scale. 
              Process billions with higher acceptance rates and lower fees.
            </p>
            
            <div className="flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-primary text-primary-foreground font-medium text-base transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 btn-premium"
                aria-label="Get started with our sales team"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
