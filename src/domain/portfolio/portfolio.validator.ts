import type { PortfolioData } from "./portfolio.types";

const SAFE_ANCHOR_PATTERN = /^#[a-z0-9-]+$/;
const SAFE_RELATIVE_ASSET_PATTERN = /^\/[a-zA-Z0-9._/-]+\.pdf$/;
const SAFE_RELATIVE_IMAGE_PATTERN = /^\/[a-zA-Z0-9._/-]+\.(?:jpg|jpeg|png|webp)$/;

export class PortfolioValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PortfolioValidationError";
  }
}

export function isSafeRelativeAssetPath(value: string): boolean {
  if (!value || value.startsWith("//") || value.includes("..")) {
    return false;
  }

  return SAFE_RELATIVE_ASSET_PATTERN.test(value);
}

export function isSafeRelativeImagePath(value: string): boolean {
  if (!value || value.startsWith("//") || value.includes("..")) {
    return false;
  }

  return SAFE_RELATIVE_IMAGE_PATTERN.test(value);
}

export function isSafeHref(href: string): boolean {
  const trimmed = href.trim();

  if (!trimmed) {
    return false;
  }

  if (SAFE_ANCHOR_PATTERN.test(trimmed)) {
    return true;
  }

  if (trimmed.startsWith("/")) {
    return isSafeRelativeAssetPath(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

export function parseSafeSiteUrl(rawUrl: string | undefined): URL | undefined {
  if (!rawUrl) {
    return undefined;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    const isLocalHttp =
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

    if (parsed.protocol === "https:" || isLocalHttp) {
      return parsed;
    }

    return undefined;
  } catch {
    return undefined;
  }
}

function assertNonEmptyText(value: string, fieldName: string): void {
  if (!value.trim()) {
    throw new PortfolioValidationError(
      `Campo obrigatório vazio na configuração do portfólio: ${fieldName}.`,
    );
  }
}

function assertSafeLink(href: string, fieldName: string): void {
  if (!isSafeHref(href)) {
    throw new PortfolioValidationError(
      `URL inválida ou protocolo não permitido em ${fieldName}.`,
    );
  }
}

export function assertValidPortfolioData(data: PortfolioData): PortfolioData {
  assertNonEmptyText(data.profile.name, "profile.name");
  assertNonEmptyText(data.profile.role, "profile.role");
  assertNonEmptyText(data.profile.tagline, "profile.tagline");
  assertNonEmptyText(data.profile.bio, "profile.bio");
  assertSafeLink(data.profile.primaryCtaHref, "profile.primaryCtaHref");

  if (data.navigation.length === 0) {
    throw new PortfolioValidationError(
      "A navegação deve conter ao menos uma seção.",
    );
  }

  if (data.profile.highlightStack.length === 0) {
    throw new PortfolioValidationError(
      "A stack de destaque deve conter ao menos uma tecnologia.",
    );
  }

  if (data.education.length === 0) {
    throw new PortfolioValidationError(
      "A formação acadêmica deve conter ao menos um item.",
    );
  }

  if (data.technologyGroups.length === 0) {
    throw new PortfolioValidationError(
      "As tecnologias devem conter ao menos uma categoria.",
    );
  }

  for (const project of data.projects) {
    assertNonEmptyText(project.title, `projects[${project.id}].title`);
    assertNonEmptyText(
      project.description,
      `projects[${project.id}].description`,
    );
    if (
      project.previewImage !== undefined &&
      !isSafeRelativeImagePath(project.previewImage)
    ) {
      throw new PortfolioValidationError(
        `Caminho inválido para imagem de prévia em projects[${project.id}].previewImage.`,
      );
    }
    assertSafeLink(
      project.repositoryUrl,
      `projects[${project.id}].repositoryUrl`,
    );
    if (project.secondaryLink !== undefined) {
      assertNonEmptyText(
        project.secondaryLink.label,
        `projects[${project.id}].secondaryLink.label`,
      );
      assertSafeLink(
        project.secondaryLink.href,
        `projects[${project.id}].secondaryLink.href`,
      );
    }
  }

  assertSafeLink(data.contact.primaryCtaHref, "contact.primaryCtaHref");

  for (const channel of data.contact.channels) {
    assertNonEmptyText(channel.label, `contact.channels[${channel.kind}].label`);
    assertSafeLink(channel.href, `contact.channels[${channel.kind}].href`);
  }

  if (
    data.contact.resume.filePath !== null &&
    !isSafeRelativeAssetPath(data.contact.resume.filePath)
  ) {
    throw new PortfolioValidationError(
      "Caminho inválido para o arquivo de currículo em contact.resume.filePath.",
    );
  }

  return data;
}
