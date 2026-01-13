

import { CheckCircle2, Lock } from "lucide-react";

const metrics = [
  {
    label: "Annual Processing Volume",
    value: "$420B+",
    description: "Handled securely across our global mesh.",
  },
  {
    label: "Uptime SLA",
    value: "99.999%",
    description: "Redundant architecture guarantees availability.",
  },
  {
    label: "Global Markets",
    value: "55+",
    description: "Direct local acquiring connections.",
  },
  {
    label: "Currencies",
    value: "150+",
    description: "Seamless FX settlement and payout.",
  },
];

const compliance = [
  "PCI DSS Level 1",
  "ISO 27001 Certified",
  "SOC 2 Type II",
  "GDPR Compliant",
  "PSD2 Ready",
];

export function TrustSection() {
  return (
    <section className="py-24 bg-secondary/50 border-y border-border">
      <div className="container-enterprise">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Narrative & Compliance */}
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-6">
                Engineered for risk reduction.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                We maintain the highest standards of security and compliance so your team doesn&apos;t have to.
                Our infrastructure is audited by the world&apos;s leading firms.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary block mb-4">
                Global Compliance Standards
              </span>
              <div className="grid sm:grid-cols-2 gap-3">
                {compliance.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="font-medium text-sm md:text-base text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 p-6 bg-background rounded-lg border border-border mt-2">
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">Bank-Grade Security</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All data is encrypted at rest and in transit using AES-256 and TLS 1.3 standards.
                Real-time threat monitoring ensures platform integrity 24/7.
              </p>
            </div>
          </div>

          {/* Right: Hard Metrics Grid */}
          <div className="grid sm:grid-cols-2 gap-px bg-border border border-border overflow-hidden rounded-xl shadow-sm">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-background p-8 md:p-10 flex flex-col justify-center gap-2">
                <span className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
                  {metric.value}
                </span>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide mt-2">
                  {metric.label}
                </span>
                <p className="text-sm text-muted-foreground mt-1">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
