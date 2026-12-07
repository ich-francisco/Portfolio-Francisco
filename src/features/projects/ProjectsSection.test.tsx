import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { ProjectsSection } from "./ProjectsSection";

describe("ProjectsSection", () => {
  it("renderiza todos os projetos com tecnologias e links externos seguros", () => {
    render(
      <ProjectsSection
        title={portfolioData.projectsTitle}
        projects={portfolioData.projects}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: portfolioData.projectsTitle }),
    ).toBeInTheDocument();

    for (const project of portfolioData.projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(project.description)).toBeInTheDocument();

      const repoLink = screen.getByRole("link", {
        name: `Repositório no GitHub do projeto ${project.title}`,
      });
      expect(repoLink).toHaveAttribute("href", project.repositoryUrl);
      expect(repoLink).toHaveAttribute("target", "_blank");
      expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");

      if (project.previewImage) {
        const previewImg = screen.getByAltText(
          `Prévia visual do projeto ${project.title}`,
        );
        expect(previewImg).toBeInTheDocument();
      }

      if (project.secondaryLink) {
        const secondaryLink = screen.getByRole("link", {
          name: `${project.secondaryLink.label} do projeto ${project.title}`,
        });
        expect(secondaryLink).toHaveAttribute("href", project.secondaryLink.href);
        expect(secondaryLink).toHaveAttribute("target", "_blank");
        expect(secondaryLink).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });
});
