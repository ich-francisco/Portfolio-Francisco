import { Badge } from "@/components/ui/Badge/Badge";
import type {
  EducationItem,
  TechnologyGroup,
} from "@/domain/portfolio/portfolio.types";
import styles from "./AboutSection.module.css";

interface AboutSectionProps {
  readonly bioTitle: string;
  readonly bio: string;
  readonly educationTitle: string;
  readonly education: readonly EducationItem[];
  readonly technologiesTitle: string;
  readonly technologyGroups: readonly TechnologyGroup[];
}

export function AboutSection({
  bioTitle,
  bio,
  educationTitle,
  education,
  technologiesTitle,
  technologyGroups,
}: AboutSectionProps) {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className={styles.section}
    >
      <div className="container">
        <h2 id="sobre-heading" className="sr-only">
          Sobre mim, formação acadêmica e tecnologias
        </h2>

        <div className={styles.layout}>
          <div className={styles.leftColumn}>
            <article className={styles.card}>
              <h3 className={styles.cardTitle}>{bioTitle}</h3>
              <p className={styles.bioText}>{bio}</p>
            </article>

            <article className={styles.card}>
              <h3 className={styles.cardTitle}>{educationTitle}</h3>
              <ul className={styles.educationList}>
                {education.map((item) => (
                  <li key={item.id} className={styles.educationItem}>
                    <p className={styles.degree}>{item.degree}</p>
                    <p className={styles.institution}>
                      {item.institution}
                      <span className={styles.period}> · {item.period}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className={`${styles.card} ${styles.techCard}`}>
            <h3 className={styles.cardTitle}>{technologiesTitle}</h3>

            <div className={styles.techGroups}>
              {technologyGroups.map((group) => (
                <div key={group.id} className={styles.techGroup}>
                  <h4 className={styles.categoryTitle}>{group.category}</h4>
                  <ul
                    className={styles.techList}
                    aria-label={`Tecnologias de ${group.category}`}
                  >
                    {group.items.map((tech) => (
                      <li key={tech}>
                        <Badge variant="default">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
