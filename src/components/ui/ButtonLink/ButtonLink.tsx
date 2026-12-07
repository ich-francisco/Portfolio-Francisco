import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  readonly href: string | null;
  readonly children: ReactNode;
  readonly variant?: "primary" | "secondary";
  readonly size?: "sm" | "md";
  readonly external?: boolean;
  readonly download?: boolean | string;
  readonly disabledReason?: string;
  readonly icon?: ReactNode;
  readonly className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  download,
  disabledReason,
  icon,
  className,
}: ButtonLinkProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    href === null ? styles.disabled : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (href === null) {
    return (
      <span
        role="button"
        aria-disabled="true"
        title={disabledReason}
        className={classes}
      >
        {icon ? <span className={styles.icon}>{icon}</span> : null}
        <span>{children}</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
    >
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <span>{children}</span>
    </a>
  );
}
