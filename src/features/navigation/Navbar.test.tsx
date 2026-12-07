import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("renderiza marca, links SPA em PT-BR e destaca a seção ativa ao clicar", async () => {
    const user = userEvent.setup();

    render(
      <Navbar
        monogram={portfolioData.profile.monogram}
        brandName={portfolioData.profile.name}
        items={portfolioData.navigation}
      />,
    );

    expect(screen.getByText("Francisco Oliveira")).toBeInTheDocument();

    const inicioLink = screen.getByRole("link", { name: "Início" });
    const projetosLink = screen.getByRole("link", { name: "Projetos" });

    expect(inicioLink).toHaveAttribute("aria-current", "location");

    await user.click(projetosLink);
    expect(projetosLink).toHaveAttribute("aria-current", "location");
  });

  it("abre e fecha o menu mobile por clique e pela tecla Escape", async () => {
    const user = userEvent.setup();

    render(
      <Navbar
        monogram={portfolioData.profile.monogram}
        brandName={portfolioData.profile.name}
        items={portfolioData.navigation}
      />,
    );

    const toggleButton = screen.getByRole("button", {
      name: "Abrir menu de navegação",
    });

    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleButton);
    expect(
      screen.getByRole("navigation", { name: "Navegação móvel" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Fechar menu de navegação" }),
    ).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("navigation", { name: "Navegação móvel" }),
    ).not.toBeInTheDocument();

    await user.click(toggleButton);
    await user.click(screen.getByTestId("mobile-nav-backdrop"));
    expect(
      screen.queryByRole("navigation", { name: "Navegação móvel" }),
    ).not.toBeInTheDocument();
  });
});
