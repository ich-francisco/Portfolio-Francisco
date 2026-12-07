import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons/Icons";
import type {
  ContactChannelKind,
  ContactData,
} from "@/domain/portfolio/portfolio.types";
import styles from "./ContactSection.module.css";

interface ContactSectionProps {
  readonly contact: ContactData;
}

function renderChannelIcon(kind: ContactChannelKind) {
  switch (kind) {
    case "github":
      return <GitHubIcon size={17} />;
    case "linkedin":
      return <LinkedInIcon size={17} />;
    case "whatsapp":
      return <WhatsAppIcon size={17} />;
    case "email":
      return <MailIcon size={17} />;
  }
}

export function ContactSection({ contact }: ContactSectionProps) {
  const isResumeAvailable = contact.resume.filePath !== null;
  const isPrimaryCtaExternal = contact.primaryCtaHref.startsWith("https://");

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className={styles.section}
    >
      <div className="container">
        <div className={styles.card}>
          <h2 id="contato-heading" className={styles.heading}>
            {contact.title}
          </h2>

          <p className={styles.description}>{contact.description}</p>

          <ul className={styles.channelList} aria-label="Links de contato">
            {contact.channels.map((channel) => (
              <li key={channel.kind} className={styles.channelItem}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className={styles.channelLink}
                >
                  <span className={styles.channelIcon}>
                    {renderChannelIcon(channel.kind)}
                  </span>
                  <span>{channel.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <ButtonLink
              href={contact.primaryCtaHref}
              variant="primary"
              size="md"
              external={isPrimaryCtaExternal}
            >
              {contact.primaryCtaLabel}
            </ButtonLink>

            <ButtonLink
              href={contact.resume.filePath}
              variant="secondary"
              size="md"
              download={
                isResumeAvailable ? contact.resume.downloadFileName : undefined
              }
              disabledReason={
                isResumeAvailable ? undefined : contact.resume.unavailableHint
              }
              icon={<DownloadIcon size={16} />}
            >
              {contact.resume.label}
            </ButtonLink>
          </div>

          {!isResumeAvailable ? (
            <p className={styles.resumeNote}>{contact.resume.unavailableHint}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
