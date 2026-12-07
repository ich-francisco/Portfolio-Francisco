import { Badge } from "@/components/ui/Badge/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import type { ProfileData } from "@/domain/portfolio/portfolio.types";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  readonly profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className={styles.hero}
    >
      <div className={`container ${styles.content}`}>
        <div className={styles.headingGroup}>
          <h1 id="hero-heading" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.role}>{profile.role}</p>
        </div>

        <p className={styles.tagline}>{profile.tagline}</p>

        <ul className={styles.stackList} aria-label="Stack principal">
          {profile.highlightStack.map((technology) => (
            <li key={technology}>
              <Badge variant="default">{technology}</Badge>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ButtonLink href={profile.primaryCtaHref} variant="primary" size="md">
            {profile.primaryCtaLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
