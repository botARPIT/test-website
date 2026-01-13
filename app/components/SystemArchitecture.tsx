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

          {/* Desktop View - High Fidelity Video Asset */}
          <div className="hidden md:flex w-full max-w-3xl h-[280px] border border-border bg-secondary/10 rounded-xl relative overflow-hidden items-center justify-center">
            <video
              src="/Fintech_Video_Refinement_Request.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="object-cover w-full h-full opacity-90 grayscale-[20%] contrast-125"
              aria-label="System architecture data flow visualization"
            />
            {/* Fallback Overlay / Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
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
