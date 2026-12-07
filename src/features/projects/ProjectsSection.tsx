import { Badge } from "@/components/ui/Badge/Badge";
import { ArrowUpRightIcon } from "@/components/ui/Icons/Icons";
import type { ProjectItem } from "@/domain/portfolio/portfolio.types";
import { ProjectPreview } from "./ProjectPreview";
import styles from "./ProjectsSection.module.css";

interface ProjectsSectionProps {
  readonly title: string;
  readonly projects: readonly ProjectItem[];
}

export function ProjectsSection({ title, projects }: ProjectsSectionProps) {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className={styles.section}
    >
      <div className="container">
        <h2 id="projetos-heading" className={styles.heading}>
          {title}
        </h2>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.previewWrapper}>
                <ProjectPreview
                  kind={project.previewKind}
                  title={project.title}
                  imageSrc={project.previewImage}
                />
              </div>

              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <ul
                  className={styles.techList}
                  aria-label={`Tecnologias utilizadas em ${project.title}`}
                >
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="compact">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardFooter}>
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionLink}
                  aria-label={`Repositório no GitHub do projeto ${project.title}`}
                >
                  <span>GitHub</span>
                </a>

                {project.secondaryLink ? (
                  <a
                    href={project.secondaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionLink}
                    aria-label={`${project.secondaryLink.label} do projeto ${project.title}`}
                  >
                    <span>{project.secondaryLink.label}</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
