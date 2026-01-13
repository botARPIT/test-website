

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden shadow-inner-depth">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none mix-blend-soft-light" />
      {/* Radial Glow Layer */}
      <div className="absolute inset-0 bg-gradient-radial-dark pointer-events-none" />
      
      <div className="container-enterprise relative z-10">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-8">
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Ready to modernize your stack?
          </h2>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
            Join the forward-thinking enterprises moving billions on our infrastructure.
            No setup fees. No hidden costs. Just performance.
          </p>
          
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-background text-primary font-medium text-base transition-all hover:bg-background/90 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary btn-premium"
            >
              Contact Sales
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
