"use client";

import { usePortfolioFlow } from "@/components/sections/PortfolioFlowContext";
import { WhereToStart } from "@/components/sections/WhereToStart";
import { SelectedWork } from "@/components/sections/SelectedWork";

/**
 * Reorders WhereToStart vs SelectedWork based on the Hero Audience toggle (I-06):
 * - "I have a project": WhereToStart first, then SelectedWork
 * - "I'm hiring": SelectedWork first, then WhereToStart
 */
export function AudienceOrderedPair() {
  const { audience } = usePortfolioFlow();

  if (audience === "hiring") {
    return (
      <>
        <SelectedWork />
        <WhereToStart />
      </>
    );
  }

  return (
    <>
      <WhereToStart />
      <SelectedWork />
    </>
  );
}
