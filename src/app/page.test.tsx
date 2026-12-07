import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { isSafeHref } from "@/domain/portfolio/portfolio.validator";
import HomePage from "./page";

describe("HomePage (SPA Integration)", () => {
  it("renderiza landmarks semânticos e todas as 4 telas vinculadas à navegação", () => {
    const { container } = render(<HomePage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      "conteudo-principal",
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    for (const item of portfolioData.navigation) {
      const section = container.querySelector(`section#${item.id}`);
      expect(section).not.toBeNull();

      const navLink = screen.getByRole("link", { name: item.label });
      expect(navLink).toHaveAttribute("href", `#${item.id}`);
    }
  });

  it("garante que todos os links renderizados na SPA são seguros e protegem abas externas", () => {
    const { container } = render(<HomePage />);
    const anchors = Array.from(container.querySelectorAll("a"));

    expect(anchors.length).toBeGreaterThan(0);

    for (const anchor of anchors) {
      const href = anchor.getAttribute("href") ?? "";
      expect(isSafeHref(href)).toBe(true);

      if (anchor.getAttribute("target") === "_blank") {
        expect(anchor.getAttribute("rel")).toBe("noopener noreferrer");
      }
    }
  });

  it("atualiza o destaque da navegação SPA ao clicar em uma seção", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const contatoLink = screen.getByRole("link", { name: "Contato" });
    await user.click(contatoLink);

    expect(contatoLink).toHaveAttribute("aria-current", "location");
  });
});
