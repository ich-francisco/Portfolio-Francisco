"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons/Icons";
import type { NavItem, SectionId } from "@/domain/portfolio/portfolio.types";
import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./Navbar.module.css";

interface NavbarProps {
  readonly monogram: string;
  readonly brandName: string;
  readonly items: readonly NavItem[];
}

export function Navbar({ monogram, brandName, items }: NavbarProps) {
  const [sectionIds] = useState<readonly SectionId[]>(() =>
    items.map((item) => item.id),
  );
  const { activeSection, selectSection } = useActiveSection(sectionIds);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavigate = (sectionId: SectionId) => {
    selectSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <a
            href="#inicio"
            className={styles.brand}
            onClick={() => handleNavigate("inicio")}
          >
            <span className={styles.monogram} aria-hidden="true">
              {monogram}
            </span>
            <span className={styles.brandName}>{brandName}</span>
          </a>

          <nav aria-label="Navegação principal" className={styles.desktopNav}>
            <ul className={styles.navList}>
              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={
                        isActive
                          ? `${styles.navLink} ${styles.navLinkActive}`
                          : styles.navLink
                      }
                      onClick={() => handleNavigate(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              isMenuOpen
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            onClick={() => setIsMenuOpen((previous) => !previous)}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {isMenuOpen ? (
          <nav
            id="mobile-navigation-panel"
            aria-label="Navegação móvel"
            className={styles.mobilePanel}
          >
            <ul className={`container ${styles.mobileList}`}>
              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={
                        isActive
                          ? `${styles.mobileLink} ${styles.mobileLinkActive}`
                          : styles.mobileLink
                      }
                      onClick={() => handleNavigate(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </header>

      {isMenuOpen ? (
        <div
          className={styles.backdrop}
          aria-hidden="true"
          data-testid="mobile-nav-backdrop"
          onClick={() => setIsMenuOpen(false)}
        />
      ) : null}
    </>
  );
}
