import styles from "./SectionDivider.module.css";

export function SectionDivider() {
  return <hr className={styles.divider} aria-hidden="true" />;
}
