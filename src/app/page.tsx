import { SectionDivider } from "@/components/ui/SectionDivider/SectionDivider";
import { portfolioData } from "@/data/portfolio.data";
import { AboutSection } from "@/features/about/AboutSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { Footer } from "@/features/contact/Footer";
import { HeroSection } from "@/features/hero/HeroSection";
import { Navbar } from "@/features/navigation/Navbar";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Navbar
        monogram={portfolioData.profile.monogram}
        brandName={portfolioData.profile.name}
        items={portfolioData.navigation}
      />

      <main id="conteudo-principal" className={styles.main}>
        <HeroSection profile={portfolioData.profile} />

        <div className="container">
          <SectionDivider />
        </div>

        <AboutSection
          bioTitle={portfolioData.profile.bioTitle}
          bio={portfolioData.profile.bio}
          educationTitle={portfolioData.educationTitle}
          education={portfolioData.education}
          technologiesTitle={portfolioData.technologiesTitle}
          technologyGroups={portfolioData.technologyGroups}
        />

        <div className="container">
          <SectionDivider />
        </div>

        <ProjectsSection
          title={portfolioData.projectsTitle}
          projects={portfolioData.projects}
        />

        <div className="container">
          <SectionDivider />
        </div>

        <ContactSection contact={portfolioData.contact} />
      </main>

      <Footer footer={portfolioData.footer} />
    </div>
  );
}
