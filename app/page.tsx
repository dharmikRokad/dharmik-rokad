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
import { Contact } from "@/components/sections/Contact";
import { SITE_META } from "@/content/site";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_META.name,
    url: SITE_META.url,
    jobTitle: "Flutter Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressCountry: "IN",
    },
    sameAs: ["https://www.linkedin.com/in/dharmik-rokad-775000272"],
  };

  return (
    <PortfolioFlowProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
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
        <Contact />
      </main>
    </PortfolioFlowProvider>
  );
}
