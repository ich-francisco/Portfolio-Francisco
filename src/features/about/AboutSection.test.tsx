import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { AboutSection } from "./AboutSection";

describe("AboutSection", () => {
  it("renderiza bio, formação acadêmica e grupos de tecnologias", () => {
    render(
      <AboutSection
        bioTitle={portfolioData.profile.bioTitle}
        bio={portfolioData.profile.bio}
        educationTitle={portfolioData.educationTitle}
        education={portfolioData.education}
        technologiesTitle={portfolioData.technologiesTitle}
        technologyGroups={portfolioData.technologyGroups}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: portfolioData.profile.bioTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolioData.profile.bio)).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 3, name: portfolioData.educationTitle }),
    ).toBeInTheDocument();
    for (const item of portfolioData.education) {
      expect(screen.getByText(item.degree)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", {
        level: 3,
        name: portfolioData.technologiesTitle,
      }),
    ).toBeInTheDocument();
    for (const group of portfolioData.technologyGroups) {
      expect(screen.getByText(group.category)).toBeInTheDocument();
      for (const tech of group.items) {
        expect(screen.getByText(tech)).toBeInTheDocument();
      }
    }
  });
});
