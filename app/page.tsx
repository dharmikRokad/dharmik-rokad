import { PortfolioFlowProvider } from "@/components/sections/PortfolioFlowContext";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { AudienceOrderedPair } from "@/components/sections/AudienceOrderedPair";

export default function HomePage() {
  return (
    <PortfolioFlowProvider>
      <main>
        <Hero />
        <ProofStrip />
        <AudienceOrderedPair />
      </main>
    </PortfolioFlowProvider>
  );
}
