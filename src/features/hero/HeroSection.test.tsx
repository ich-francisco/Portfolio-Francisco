import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { HeroSection } from "./HeroSection";

describe("HeroSection", () => {
  it("renderiza nome, cargo, frase de impacto, stack principal e CTA de projetos", () => {
    render(<HeroSection profile={portfolioData.profile} />);

    expect(
      screen.getByRole("heading", { level: 1, name: portfolioData.profile.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolioData.profile.role)).toBeInTheDocument();
    expect(screen.getByText(portfolioData.profile.tagline)).toBeInTheDocument();

    for (const tech of portfolioData.profile.highlightStack) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }

    const cta = screen.getByRole("link", {
      name: portfolioData.profile.primaryCtaLabel,
    });
    expect(cta).toHaveAttribute("href", "#projetos");
  });
});
