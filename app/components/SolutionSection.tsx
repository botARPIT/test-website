"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, hoverInteraction } from "../lib/motionConfig";

export function SolutionSection() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-enterprise">
        <div className="max-w-3xl mb-16 md:mb-24">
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
          className="grid md:grid-cols-3 gap-8"
        >
          {/* 1. Unified Integration - Visual: Merge */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={hoverInteraction}
            className="flex flex-col gap-6 p-6 border border-border rounded-xl bg-secondary/10 cursor-default"
          >
            <div className="h-32 w-full bg-background border border-border rounded-lg flex items-center justify-center relative overflow-hidden">
               {/* Metaphor: 3 lines becoming 1 */}
               <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                 <div className="w-8 h-1 bg-border rounded-full" />
                 <div className="w-8 h-1 bg-border rounded-full" />
                 <div className="w-8 h-1 bg-border rounded-full" />
               </div>
               <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center">
                 <div className="w-12 h-2 bg-primary rounded-full shadow-sm" />
               </div>
               {/* Connecting curve */}
               <div className="absolute inset-0 flex items-center justify-center opacity-20">
                 <svg width="100" height="40" viewBox="0 0 100 40" fill="none" stroke="currentColor" className="text-primary">
                    <path d="M0 10 C 50 10, 50 20, 100 20" strokeWidth="2" />
                    <path d="M0 30 C 50 30, 50 20, 100 20" strokeWidth="2" />
                 </svg>
               </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Unified Integration</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access 55+ markets via a single API.
              </p>
            </div>
          </motion.div>

          {/* 2. Intelligent Routing - Visual: Path Selection */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={hoverInteraction}
            className="flex flex-col gap-6 p-6 border border-border rounded-xl bg-secondary/10 cursor-default"
          >
            <div className="h-32 w-full bg-background border border-border rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-16 h-px bg-primary/20 relative">
                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-8 h-4 bg-background border border-primary/30 rounded-sm" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="w-2 h-2 rounded-full border border-border" />
                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,0,0,0.1)]" />
                  <div className="w-2 h-2 rounded-full border border-border" />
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

          {/* 3. Reconciliation - Visual: Matching Blocks */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={hoverInteraction}
            className="flex flex-col gap-6 p-6 border border-border rounded-xl bg-secondary/10 cursor-default"
          >
            <div className="h-32 w-full bg-background border border-border rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="relative">
                {/* Unmatched State */}
                <div className="flex gap-1 mb-2 opacity-40">
                  <div className="w-8 h-8 border border-dashed border-foreground/50 rounded" />
                  <div className="w-8 h-8 bg-stone-200 rounded" />
                </div>
                {/* Matched State */}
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
