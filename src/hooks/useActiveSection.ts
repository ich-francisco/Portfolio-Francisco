"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/domain/portfolio/portfolio.types";

interface UseActiveSectionResult {
  readonly activeSection: SectionId;
  readonly selectSection: (sectionId: SectionId) => void;
}

function isSectionId(
  candidate: string,
  sectionIds: readonly SectionId[],
): candidate is SectionId {
  return sectionIds.some((id) => id === candidate);
}

export function useActiveSection(
  sectionIds: readonly SectionId[],
): UseActiveSectionResult {
  const defaultSection: SectionId = sectionIds[0] ?? "inicio";
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection);

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (isSectionId(hashId, sectionIds)) {
        setActiveSection(hashId);
      }
    };

    window.addEventListener("hashchange", syncFromHash);

    if (typeof IntersectionObserver === "undefined") {
      return () => {
        window.removeEventListener("hashchange", syncFromHash);
      };
    }

    const observedElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (observedElements.length === 0) {
      return () => {
        window.removeEventListener("hashchange", syncFromHash);
      };
    }

    const visibilityRatios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (isSectionId(id, sectionIds)) {
            visibilityRatios.set(
              id,
              entry.isIntersecting ? entry.intersectionRatio : 0,
            );
          }
        }

        let topSection: SectionId | null = null;
        let maxRatio = 0;

        for (const id of sectionIds) {
          const ratio = visibilityRatios.get(id) ?? 0;
          if (ratio > maxRatio) {
            maxRatio = ratio;
            topSection = id;
          }
        }

        if (topSection !== null) {
          setActiveSection(topSection);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const element of observedElements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [sectionIds]);

  return {
    activeSection,
    selectSection: setActiveSection,
  };
}
