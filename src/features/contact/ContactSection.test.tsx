import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import { ContactSection } from "./ContactSection";

describe("ContactSection", () => {
  it("renderiza canais GitHub, LinkedIn, WhatsApp e E-mail com segurança de links externos", () => {
    render(<ContactSection contact={portfolioData.contact} />);

    expect(
      screen.getByRole("heading", { level: 2, name: portfolioData.contact.title }),
    ).toBeInTheDocument();

    const github = screen.getByRole("link", { name: "GitHub" });
    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    const whatsapp = screen.getByRole("link", { name: "WhatsApp" });
    const email = screen.getByRole("link", { name: "E-mail" });

    for (const externalLink of [github, linkedin, whatsapp]) {
      expect(externalLink).toHaveAttribute("target", "_blank");
      expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");
    }

    expect(email).toHaveAttribute("href", "mailto:francisco.neto05@proton.me");
    expect(email).not.toHaveAttribute("target");

    const primaryCta = screen.getByRole("link", {
      name: portfolioData.contact.primaryCtaLabel,
    });
    expect(primaryCta).toHaveAttribute("href", "https://wa.me/5531975098158");
    expect(primaryCta).toHaveAttribute("target", "_blank");
    expect(primaryCta).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("exibe o botão de currículo desabilitado com orientação quando filePath for null", () => {
    render(<ContactSection contact={portfolioData.contact} />);

    const disabledResumeButton = screen.getByRole("button", {
      name: portfolioData.contact.resume.label,
    });
    expect(disabledResumeButton).toHaveAttribute("aria-disabled", "true");
    expect(
      screen.getByText(portfolioData.contact.resume.unavailableHint),
    ).toBeInTheDocument();
  });

  it("ativa o link de download quando resume.filePath está configurado", () => {
    const contactWithResume = {
      ...portfolioData.contact,
      resume: {
        ...portfolioData.contact.resume,
        filePath: "/curriculo-francisco-oliveira.pdf",
      },
    };

    render(<ContactSection contact={contactWithResume} />);

    const downloadLink = screen.getByRole("link", {
      name: contactWithResume.resume.label,
    });
    expect(downloadLink).toHaveAttribute(
      "href",
      "/curriculo-francisco-oliveira.pdf",
    );
    expect(downloadLink).toHaveAttribute(
      "download",
      contactWithResume.resume.downloadFileName,
    );
  });
});
