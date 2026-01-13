export function ProblemSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container-enterprise">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 text-primary">
            The hidden tax of <br />
            fragmented access.
          </h2>

          <div className="space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <p>
              Every additional payment provider adds latency, not value. 
              Legacy stacks force you to patch together disparate systems for fraud, 
              processing, and payouts.
            </p>
            <p>
              The result? <span className="text-primary font-medium">Lost revenue.</span> False declines. 
              And a customer experience that degrades with every handoff.
            </p>
            <div className="pt-8">
              <div className="h-px w-24 bg-border" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
