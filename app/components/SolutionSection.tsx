"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, springTransition } from "../lib/motionConfig";

export function SolutionSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container-enterprise">
        <div className="max-w-3xl mb-16 md:mb-24 mx-auto text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-6">
            Structural efficiency.
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Legacy systems add friction. We engineered a platform that collapses complexity into a single line of code.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0"
        >
          {/* 1. Unified Integration - Left / Tilted */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -12, rotate: 0, scale: 1, zIndex: 30, transition: springTransition }}
            className="w-full max-w-sm p-8 bg-background rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:-rotate-2 md:translate-y-6 md:scale-95 md:mr-[-2rem] relative z-10 border border-black/5 cursor-pointer origin-bottom-right"
          >
            <div className="h-32 w-full bg-secondary/20 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
               <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                 <div className="w-8 h-1 bg-foreground/10 rounded-full" />
                 <div className="w-8 h-1 bg-foreground/10 rounded-full" />
                 <div className="w-8 h-1 bg-foreground/10 rounded-full" />
               </div>
               <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center">
                 <div className="w-12 h-2 bg-primary rounded-full shadow-sm" />
               </div>
               <svg width="100" height="40" viewBox="0 0 100 40" fill="none" stroke="currentColor" className="absolute inset-0 m-auto text-primary/20">
                  <path d="M0 10 C 50 10, 50 20, 100 20" strokeWidth="2" />
                  <path d="M0 30 C 50 30, 50 20, 100 20" strokeWidth="2" />
               </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Unified Integration</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access 55+ markets via a single API.
              </p>
            </div>
          </motion.div>

          {/* 2. Intelligent Routing - Center / Dominant */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -12, scale: 1.02, zIndex: 30, transition: springTransition }}
            className="w-full max-w-sm p-8 bg-background rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-20 border border-black/5 cursor-pointer"
          >
            <div className="h-32 w-full bg-secondary/20 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-16 h-px bg-primary/20 relative">
                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-8 h-4 bg-background border border-primary/30 rounded-sm" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="w-2 h-2 rounded-full border border-black/5" />
                  <div className="w-2 h-2 rounded-full bg-primary shadow-sm" />
                  <div className="w-2 h-2 rounded-full border border-black/5" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Intelligent Routing</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Real-time cost and acceptance optimization.
              </p>
            </div>
          </motion.div>

          {/* 3. Reconciliation - Right / Tilted */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -12, rotate: 0, scale: 1, zIndex: 30, transition: springTransition }}
            className="w-full max-w-sm p-8 bg-background rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:rotate-2 md:translate-y-6 md:scale-95 md:ml-[-2rem] relative z-10 border border-black/5 cursor-pointer origin-bottom-left"
          >
            <div className="h-32 w-full bg-secondary/20 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
              <div className="relative">
                <div className="flex gap-1 mb-2 opacity-40">
                  <div className="w-8 h-8 border border-dashed border-foreground/30 rounded" />
                  <div className="w-8 h-8 bg-black/5 rounded" />
                </div>
                <div className="flex gap-1 z-10">
                   <div className="w-8 h-8 bg-primary rounded shadow-sm flex items-center justify-center text-primary-foreground text-[10px]">Tx</div>
                   <div className="w-8 h-8 bg-primary/80 rounded shadow-sm flex items-center justify-center text-primary-foreground text-[10px]">=</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Auto-Reconciliation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Instant settlement matching.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
