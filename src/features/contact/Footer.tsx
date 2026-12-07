import type { FooterData } from "@/domain/portfolio/portfolio.types";
import styles from "./Footer.module.css";

interface FooterProps {
  readonly footer: FooterData;
}

export function Footer({ footer }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>
          © {footer.year} {footer.copyrightOwner}. {footer.locationNotice}
        </p>
      </div>
    </footer>
  );
}
