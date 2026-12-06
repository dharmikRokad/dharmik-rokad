import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a Flutter project or reach Dharmik Rokad directly.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="pt-[72px]">
        <Contact />
      </main>
    </PageTransition>
  );
}
