"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { AudienceMode } from "@/content/site";

type PortfolioFlowContextValue = {
  audience: AudienceMode;
  setAudience: (mode: AudienceMode) => void;
  selectedProjectType: string | null;
  selectProjectTypeAndJump: (projectType: string) => void;
};

const PortfolioFlowContext = createContext<PortfolioFlowContextValue | null>(
  null
);

export function PortfolioFlowProvider({ children }: { children: ReactNode }) {
  const [audience, setAudience] = useState<AudienceMode>("project");
  const [selectedProjectType, setSelectedProjectType] = useState<string | null>(
    null
  );

  const selectProjectTypeAndJump = useCallback((projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const selectEl = contactEl.querySelector<HTMLSelectElement>(
          'select[name="projectType"]'
        );
        const nameEl =
          contactEl.querySelector<HTMLInputElement>('input[name="name"]');
        if (selectEl) {
          selectEl.value = projectType;
        }
        nameEl?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  return (
    <PortfolioFlowContext.Provider
      value={{
        audience,
        setAudience,
        selectedProjectType,
        selectProjectTypeAndJump,
      }}
    >
      {children}
    </PortfolioFlowContext.Provider>
  );
}

export function usePortfolioFlow() {
  const ctx = useContext(PortfolioFlowContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioFlow must be used inside PortfolioFlowProvider"
    );
  }
  return ctx;
}

export function useOptionalPortfolioFlow() {
  return useContext(PortfolioFlowContext);
}
