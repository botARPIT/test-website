

import { Quote } from "lucide-react";

const companies = [
  "TechGlobal",
  "FinStream",
  "NordicBank",
  "AlphaTrade",
  "MegaRetail",
  "LogisticsOne",
];

export function SocialProof() {
  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container-enterprise">
        <div className="flex flex-col items-center text-center gap-12">
          
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Trusted by category leaders
            </h3>
            {/* Logo Grid - Using Typography for Cleanliness and Performance */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-center opacity-70 grayscale transition-all duration-300 hover:grayscale-0 hover:opacity-100">
              {companies.map((company) => (
                <div 
                  key={company} 
                  className="text-xl md:text-2xl font-bold text-foreground/40 hover:text-foreground/80 cursor-default select-none flex items-center justify-center font-heading"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12 bg-secondary/20 p-8 md:p-12 rounded-2xl relative">
            <Quote className="absolute top-8 left-8 w-8 h-8 text-primary/10 rotate-180" />
            <blockquote className="relative z-10 text-xl md:text-2xl font-medium text-foreground leading-relaxed">
              &quot;We migrated our entire payment volume in less than three weeks. 
              The reliability of the platform has been absolute, even during our peak trading hours. 
              It&apos;s rare to find infrastructure this boringly effective.&quot;
            </blockquote>
            <div className="mt-8 flex flex-col items-center">
              <cite className="not-italic font-semibold text-primary">
                Elena Fisher
              </cite>
              <span className="text-sm text-muted-foreground">
                CTO, FinStream Global
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
