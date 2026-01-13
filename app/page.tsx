import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { SystemArchitecture } from "./components/SystemArchitecture";
import { SolutionSection } from "./components/SolutionSection";
import { SocialProof } from "./components/SocialProof";
import { TrustSection } from "./components/TrustSection";
import { CTASection } from "./components/CTASection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <ProblemSection />
      <SystemArchitecture />
      <SolutionSection />
      <SocialProof />
      <TrustSection />
      <CTASection />
    </main>
  );
}
