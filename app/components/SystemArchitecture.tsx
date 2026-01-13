"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export function SystemArchitecture() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { label: "Fragmented Inputs", description: "Consolidate global pay-ins" },
    { label: "Intelligent Routing", description: "Dynamic cost & success optimization" },
    { label: "Unified Settlement", description: "Verified reconciliation" }
  ];

  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container-enterprise">
        <div className="flex flex-col items-center gap-12">
          
          <div className="text-center max-w-lg">
            <h2 className="text-2xl font-bold text-primary mb-3">
              Orchestrated precision
            </h2>
            <p className="text-muted-foreground text-lg">
              Dynamic routing that turns fragmented global inputs into reliable settlement.
            </p>
          </div>

          {/* Desktop View - Full Architecture */}
          <div className="hidden md:flex w-full max-w-3xl h-[280px] border border-border bg-secondary/10 rounded-xl relative overflow-hidden items-center justify-center">
            
            <svg width="600" height="200" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[600px] select-none">
              <defs>
                <linearGradient id="flowGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.8" />
                </linearGradient>
                <radialGradient id="nodeGradient" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="var(--background)" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.2" />
                </radialGradient>
                <filter id="coreGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              
              {/* Inputs */}
              <g className="text-muted-foreground">
                <circle cx="50" cy="50" r="3" fill="currentColor" fillOpacity="0.3" />
                <circle cx="50" cy="100" r="3" fill="currentColor" fillOpacity="0.3" />
                <circle cx="50" cy="150" r="3" fill="currentColor" fillOpacity="0.3" />
                <circle cx="50" cy="50" r="6" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                <circle cx="50" cy="100" r="6" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                <circle cx="50" cy="150" r="6" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
              </g>

              {/* Paths */}
              <motion.path d="M60 50 C 140 50, 160 100, 260 100" stroke="url(#flowGradient)" strokeWidth="1.5" className="text-primary" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} />
              <motion.path d="M60 100 C 140 100, 160 100, 260 100" stroke="url(#flowGradient)" strokeWidth="1.5" className="text-primary" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }} />
              <motion.path d="M60 150 C 140 150, 160 100, 260 100" stroke="url(#flowGradient)" strokeWidth="1.5" className="text-primary" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} />

              {/* Core */}
              <g className="text-primary">
                 <motion.circle cx="280" cy="100" r="24" fill="url(#nodeGradient)" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} />
                 <motion.circle cx="280" cy="100" r="16" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" fill="none" initial={{ scale: 0.9, opacity: 0, rotate: -45 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} />
                 <motion.circle cx="280" cy="100" r="6" fill="currentColor" filter="url(#coreGlow)" initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.7 }} />
              </g>

              {/* Output */}
              <motion.path d="M304 100 L 500 100" stroke="currentColor" strokeWidth="2" className="text-primary" strokeOpacity="0.9" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }} />
              <motion.g initial={{ opacity: 0, x: -5 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 1.2 }}>
                <rect x="500" y="82" width="36" height="36" rx="6" fill="var(--background)" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" className="text-primary" />
                <path d="M510 100 L 516 106 L 526 94" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
              </motion.g>
            </svg>
          </div>

          {/* Mobile View - Touch/Scroll Step-wise Progression */}
          <div className="md:hidden w-full flex flex-col gap-6">
            <div className="relative w-full aspect-[4/3] bg-secondary/10 border border-border rounded-xl flex items-center justify-center p-8 overflow-hidden touch-none"
                 onClick={() => setActiveStep((prev) => (prev + 1) % 3)}>
               
               {/* Mobile Step Visuals */}
               {activeStep === 0 && (
                 <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-4 items-center">
                   <div className="flex gap-4">
                     <div className="w-3 h-3 rounded-full bg-muted-foreground/40" />
                     <div className="w-3 h-3 rounded-full bg-muted-foreground/40" />
                     <div className="w-3 h-3 rounded-full bg-muted-foreground/40" />
                   </div>
                   <motion.div 
                     animate={{ height: [0, 40] }} 
                     transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                     className="w-px bg-gradient-to-b from-muted-foreground/40 to-primary" 
                   />
                   <div className="text-sm font-medium text-muted-foreground">Inputs</div>
                 </motion.div>
               )}

               {activeStep === 1 && (
                 <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center">
                   <div className="w-16 h-16 rounded-full border border-primary/20 bg-background flex items-center justify-center relative">
                     <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border border-t-primary rounded-full" />
                     <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_currentColor] text-primary" />
                   </div>
                   <div className="mt-4 text-sm font-medium text-primary">Routing</div>
                 </motion.div>
               )}

               {activeStep === 2 && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground mb-4">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-medium text-primary">Settled</div>
                  </motion.div>
               )}
               
               <div className="absolute bottom-4 flex gap-2">
                 {[0, 1, 2].map((i) => (
                   <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === activeStep ? 'bg-primary' : 'bg-primary/20'}`} />
                 ))}
               </div>
            </div>
            
            <div className="flex justify-between items-center px-2">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-primary">{steps[activeStep].label}</span>
                <span className="text-xs text-muted-foreground">{steps[activeStep].description}</span>
              </div>
              <button 
                onClick={() => setActiveStep((prev) => (prev + 1) % 3)}
                className="text-primary text-sm font-semibold hover:underline"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
