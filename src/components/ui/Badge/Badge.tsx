import type { ReactNode } from "react";
import styles from "./Badge.module.css";

interface BadgeProps {
  readonly children: ReactNode;
  readonly variant?: "default" | "compact";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const className =
    variant === "compact"
      ? `${styles.badge} ${styles.compact}`
      : styles.badge;

  return <span className={className}>{children}</span>;
}
