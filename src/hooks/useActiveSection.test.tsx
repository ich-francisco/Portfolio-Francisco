import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SectionId } from "@/domain/portfolio/portfolio.types";
import { useActiveSection } from "./useActiveSection";

const SECTION_IDS: readonly SectionId[] = [
  "inicio",
  "sobre",
  "projetos",
  "contato",
];

describe("useActiveSection", () => {
  let observerCallback: IntersectionObserverCallback | null = null;
  const disconnectMock = vi.fn();
  const observeMock = vi.fn();

  beforeEach(() => {
    observerCallback = null;
    disconnectMock.mockClear();
    observeMock.mockClear();

    for (const id of SECTION_IDS) {
      const section = document.createElement("section");
      section.id = id;
      document.body.appendChild(section);
    }

    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly scrollMargin = "";
      readonly thresholds = [0];

      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
      }

      disconnect = disconnectMock;
      observe = observeMock;
      takeRecords = () => [];
      unobserve = vi.fn();
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    window.history.replaceState(null, "", "#");
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("inicia na primeira seção e atualiza quando o IntersectionObserver reporta outra seção visível", () => {
    const { result, unmount } = renderHook(() => useActiveSection(SECTION_IDS));

    expect(result.current.activeSection).toBe("inicio");
    expect(observeMock).toHaveBeenCalledTimes(SECTION_IDS.length);

    const projetosElement = document.getElementById("projetos")!;

    act(() => {
      observerCallback?.(
        [
          {
            target: projetosElement,
            isIntersecting: true,
            intersectionRatio: 0.75,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    expect(result.current.activeSection).toBe("projetos");

    unmount();
    expect(disconnectMock).toHaveBeenCalledTimes(1);
  });

  it("atualiza a seção ativa ao chamar selectSection ou quando o hash da URL muda", () => {
    const { result } = renderHook(() => useActiveSection(SECTION_IDS));

    act(() => {
      result.current.selectSection("sobre");
    });
    expect(result.current.activeSection).toBe("sobre");

    act(() => {
      window.location.hash = "#contato";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(result.current.activeSection).toBe("contato");
  });
});
