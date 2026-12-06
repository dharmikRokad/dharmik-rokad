import { PortfolioFlowProvider } from "@/components/sections/PortfolioFlowContext";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { AudienceOrderedPair } from "@/components/sections/AudienceOrderedPair";
import { Process } from "@/components/sections/Process";
import { Experience } from "@/components/sections/Experience";
import { Toolbox } from "@/components/sections/Toolbox";
import { Education } from "@/components/sections/Education";
import { KindWords } from "@/components/sections/KindWords";
import { Faq } from "@/components/sections/Faq";

export default function HomePage() {
  return (
    <PortfolioFlowProvider>
      <main>
        <Hero />
        <ProofStrip />
        <AudienceOrderedPair />
        <Process />
        <Experience />
        <Toolbox />
        <Education />
        <KindWords />
        <Faq />
      </main>
    </PortfolioFlowProvider>
  );
}
