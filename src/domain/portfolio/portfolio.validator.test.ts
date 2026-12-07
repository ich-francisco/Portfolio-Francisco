import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio.data";
import {
  PortfolioValidationError,
  assertValidPortfolioData,
  isSafeHref,
  isSafeRelativeAssetPath,
  isSafeRelativeImagePath,
  parseSafeSiteUrl,
} from "./portfolio.validator";

describe("portfolio.validator", () => {
  describe("isSafeHref", () => {
    it("aceita URLs HTTPS, mailto, âncoras internas e caminhos relativos PDF seguros", () => {
      expect(isSafeHref("https://github.com/francisco-oliveira")).toBe(true);
      expect(isSafeHref("mailto:contato@franciscooliveira.dev")).toBe(true);
      expect(isSafeHref("#projetos")).toBe(true);
      expect(isSafeHref("/curriculo-francisco.pdf")).toBe(true);
    });

    it("rejeita esquemas perigosos, protocolos inseguros e path traversal", () => {
      expect(isSafeHref("javascript:alert(1)")).toBe(false);
      expect(isSafeHref("data:text/html,<script>alert(1)</script>")).toBe(false);
      expect(isSafeHref("http://inseguro.example.com")).toBe(false);
      expect(isSafeHref("//evil.example.com/phishing")).toBe(false);
      expect(isSafeHref("/../segredo.pdf")).toBe(false);
      expect(isSafeHref("   ")).toBe(false);
    });
  });

  describe("isSafeRelativeAssetPath", () => {
    it("aceita apenas arquivos PDF locais sob a raiz pública", () => {
      expect(isSafeRelativeAssetPath("/curriculo-francisco.pdf")).toBe(true);
      expect(isSafeRelativeAssetPath("/docs/cv_2026.pdf")).toBe(true);
    });

    it("rejeita extensões inválidas, URLs externas e travessia de diretório", () => {
      expect(isSafeRelativeAssetPath("/script.js")).toBe(false);
      expect(isSafeRelativeAssetPath("/../curriculo.pdf")).toBe(false);
      expect(isSafeRelativeAssetPath("//cdn.evil.com/cv.pdf")).toBe(false);
      expect(isSafeRelativeAssetPath("https://example.com/cv.pdf")).toBe(false);
    });
  });

  describe("isSafeRelativeImagePath", () => {
    it("aceita imagens locais seguras sob a raiz pública", () => {
      expect(isSafeRelativeImagePath("/projects/f-fitness.jpg")).toBe(true);
      expect(isSafeRelativeImagePath("/projects/app-preview.webp")).toBe(true);
      expect(isSafeRelativeImagePath("/projects/screen.png")).toBe(true);
    });

    it("rejeita extensões inválidas, URLs externas e travessia de diretório", () => {
      expect(isSafeRelativeImagePath("/projects/evil.svg")).toBe(false);
      expect(isSafeRelativeImagePath("/../segredo.jpg")).toBe(false);
      expect(isSafeRelativeImagePath("//cdn.evil.com/img.jpg")).toBe(false);
      expect(isSafeRelativeImagePath("https://example.com/img.jpg")).toBe(false);
    });
  });

  describe("parseSafeSiteUrl", () => {
    it("aceita URLs HTTPS válidas e localhost em desenvolvimento", () => {
      expect(parseSafeSiteUrl("https://franciscooliveira.dev")?.origin).toBe(
        "https://franciscooliveira.dev",
      );
      expect(parseSafeSiteUrl("http://localhost:3000")?.origin).toBe(
        "http://localhost:3000",
      );
    });

    it("retorna undefined para valores ausentes ou inseguros", () => {
      expect(parseSafeSiteUrl(undefined)).toBeUndefined();
      expect(parseSafeSiteUrl("not-a-url")).toBeUndefined();
      expect(parseSafeSiteUrl("javascript:alert(1)")).toBeUndefined();
      expect(parseSafeSiteUrl("http://example.com")).toBeUndefined();
    });
  });

  describe("assertValidPortfolioData", () => {
    it("valida a fonte oficial portfolioData sem lançar erros", () => {
      expect(assertValidPortfolioData(portfolioData)).toBe(portfolioData);
    });

    it("falha imediatamente quando um projeto contém URL maliciosa", () => {
      const invalidData = {
        ...portfolioData,
        projects: [
          {
            ...portfolioData.projects[0]!,
            repositoryUrl: "javascript:void(0)",
          },
        ],
      };

      expect(() => assertValidPortfolioData(invalidData)).toThrow(
        PortfolioValidationError,
      );
    });

    it("falha imediatamente quando resume.filePath contém path traversal", () => {
      const invalidData = {
        ...portfolioData,
        contact: {
          ...portfolioData.contact,
          resume: {
            ...portfolioData.contact.resume,
            filePath: "/../../etc/passwd.pdf",
          },
        },
      };

      expect(() => assertValidPortfolioData(invalidData)).toThrow(
        PortfolioValidationError,
      );
    });

    it("falha imediatamente quando um projeto contém previewImage inseguro", () => {
      const invalidData = {
        ...portfolioData,
        projects: [
          {
            ...portfolioData.projects[0]!,
            previewImage: "/../etc/passwd.jpg",
          },
        ],
      };

      expect(() => assertValidPortfolioData(invalidData)).toThrow(
        PortfolioValidationError,
      );
    });

    it("aceita resume.filePath válido quando o PDF for adicionado", () => {
      const dataWithResume = {
        ...portfolioData,
        contact: {
          ...portfolioData.contact,
          resume: {
            ...portfolioData.contact.resume,
            filePath: "/curriculo-francisco-oliveira.pdf",
          },
        },
      };

      expect(assertValidPortfolioData(dataWithResume)).toBe(dataWithResume);
    });
  });
});
