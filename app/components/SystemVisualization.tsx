"use client";

import { motion } from "framer-motion";

export function SystemVisualization() {
  return (
    <section className="py-24 bg-background border-y border-border overflow-hidden">
      <div className="container-enterprise">
        <div className="flex flex-col gap-12 items-center">
          <div className="text-center max-w-2xl">
            <h2 className="text-2xl font-semibold text-primary mb-4">
              Orchestration Layer
            </h2>
            <p className="text-muted-foreground">
              Intelligent routing eliminates single points of failure.
            </p>
          </div>

          <div className="relative w-full max-w-4xl h-48 md:h-64 bg-secondary/30 rounded-xl border border-border flex items-center justify-between px-8 md:px-16">
            
            {/* Input Node */}
            <div className="w-12 h-12 md:w-16 md:h-16 bg-background border border-border rounded-lg shadow-sm flex items-center justify-center z-10">
              <div className="w-4 h-4 rounded-full bg-primary" />
            </div>

            {/* Connecting Lines (Animated) */}
            <div className="absolute inset-0 flex items-center justify-center px-20 md:px-32">
              <div className="w-full h-px bg-border relative overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "100%" }}
                  transition={{ 
                    duration: 2, 
                    ease: "linear", 
                    repeat: Infinity,
                    repeatDelay: 0.5
                  }}
                  className="absolute inset-0 bg-primary/20 w-1/2"
                />
              </div>
            </div>

            {/* Router Node (Center) */}
            <div className="w-16 h-16 md:w-20 md:h-20 bg-background border border-primary/20 ring-4 ring-primary/5 rounded-full shadow-sm flex items-center justify-center z-10 relative">
               <motion.div 
                 animate={{ scale: [1, 1.1, 1] }}
                 transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                 className="w-8 h-8 rounded-full bg-primary/10 border border-primary flex items-center justify-center"
               >
                 <div className="w-2 h-2 rounded-full bg-primary" />
               </motion.div>
            </div>

            {/* Connecting Lines Split */}
             <div className="absolute right-32 top-1/2 -translate-y-1/2 w-24 h-24 hidden md:block">
                 {/* Decorative branching paths could go here */}
             </div>

            {/* Output Nodes */}
            <div className="flex flex-col gap-4 z-10">
               <div className="w-10 h-10 bg-background border border-border rounded shadow-sm opacity-50" />
               <div className="w-10 h-10 bg-background border-2 border-primary/20 rounded shadow-sm" />
               <div className="w-10 h-10 bg-background border border-border rounded shadow-sm opacity-50" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
