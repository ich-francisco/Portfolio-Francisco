import Image from "next/image";
import type { ProjectPreviewKind } from "@/domain/portfolio/portfolio.types";
import styles from "./ProjectPreview.module.css";

interface ProjectPreviewProps {
  readonly kind: ProjectPreviewKind;
  readonly title: string;
  readonly imageSrc?: string;
}

function renderArtwork(kind: ProjectPreviewKind) {
  switch (kind) {
    case "analytics":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="20" y="18" width="280" height="164" rx="10" fill="#120E1A" stroke="#7E35BA" strokeWidth="1.5" />
          <rect x="20" y="18" width="64" height="164" rx="10" fill="#1A1328" />
          <circle cx="38" cy="34" r="3.5" fill="#B8FF00" />
          <circle cx="50" cy="34" r="3.5" fill="#8C45CA" />
          <circle cx="62" cy="34" r="3.5" fill="#56018F" />
          <rect x="32" y="54" width="38" height="6" rx="3" fill="#6F36A8" />
          <rect x="32" y="70" width="30" height="6" rx="3" fill="#462666" />
          <rect x="32" y="86" width="34" height="6" rx="3" fill="#462666" />
          <rect x="32" y="102" width="26" height="6" rx="3" fill="#462666" />
          <rect x="98" y="32" width="188" height="46" rx="6" fill="#1E172D" />
          <path
            d="M110 66 C132 48, 152 68, 174 48 C196 28, 220 58, 246 42 C258 35, 268 44, 276 38"
            fill="none"
            stroke="#B8FF00"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="98" y="88" width="88" height="80" rx="6" fill="#1E172D" />
          <rect x="112" y="130" width="10" height="28" rx="2" fill="#56018F" />
          <rect x="128" y="116" width="10" height="42" rx="2" fill="#832DC9" />
          <rect x="144" y="122" width="10" height="36" rx="2" fill="#56018F" />
          <rect x="160" y="104" width="10" height="54" rx="2" fill="#B8FF00" />
          <rect x="196" y="88" width="90" height="80" rx="6" fill="#1E172D" />
          <circle cx="241" cy="128" r="24" fill="none" stroke="#36224C" strokeWidth="9" />
          <circle cx="241" cy="128" r="24" fill="none" stroke="#B8FF00" strokeWidth="9" strokeDasharray="92 60" strokeLinecap="round" />
        </svg>
      );

    case "commerce":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="20" y="20" width="194" height="160" rx="10" fill="#F4F1F8" stroke="#7E35BA" strokeWidth="1.5" />
          <rect x="20" y="20" width="194" height="22" rx="10" fill="#1E172D" />
          <circle cx="34" cy="31" r="3" fill="#B8FF00" />
          <circle cx="44" cy="31" r="3" fill="#8C45CA" />
          <rect x="34" y="54" width="96" height="54" rx="6" fill="#2A1C3E" />
          <rect x="138" y="54" width="62" height="54" rx="6" fill="#DFD4EE" />
          <rect x="34" y="118" width="52" height="48" rx="6" fill="#E6DDF3" />
          <rect x="92" y="118" width="52" height="48" rx="6" fill="#E6DDF3" />
          <rect x="150" y="118" width="50" height="48" rx="6" fill="#56018F" />
          <rect x="158" y="148" width="34" height="8" rx="4" fill="#B8FF00" />
          <rect x="226" y="24" width="74" height="152" rx="14" fill="#14101C" stroke="#B8FF00" strokeWidth="1.5" />
          <rect x="234" y="40" width="58" height="62" rx="6" fill="#2A1C3E" />
          <rect x="234" y="110" width="58" height="10" rx="4" fill="#4E2B74" />
          <rect x="234" y="126" width="40" height="8" rx="4" fill="#37224E" />
          <rect x="234" y="146" width="58" height="18" rx="5" fill="#B8FF00" />
        </svg>
      );

    case "collab":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="20" y="18" width="280" height="164" rx="10" fill="#120E1A" stroke="#7E35BA" strokeWidth="1.5" />
          <rect x="20" y="18" width="280" height="24" rx="10" fill="#1D162C" />
          <circle cx="36" cy="30" r="3.5" fill="#B8FF00" />
          <circle cx="48" cy="30" r="3.5" fill="#8C45CA" />
          <rect x="34" y="56" width="74" height="7" rx="3.5" fill="#8C45CA" />
          <rect x="46" y="72" width="118" height="7" rx="3.5" fill="#4F356E" />
          <rect x="46" y="88" width="94" height="7" rx="3.5" fill="#B8FF00" />
          <rect x="60" y="104" width="126" height="7" rx="3.5" fill="#4F356E" />
          <rect x="46" y="120" width="84" height="7" rx="3.5" fill="#8C45CA" />
          <rect x="34" y="136" width="110" height="7" rx="3.5" fill="#4F356E" />
          <rect x="34" y="152" width="62" height="7" rx="3.5" fill="#6F36A8" />
          <rect x="220" y="54" width="66" height="52" rx="8" fill="#231936" stroke="#B8FF00" strokeWidth="1.5" />
          <circle cx="253" cy="74" r="10" fill="#8C45CA" />
          <path d="M236 98 C236 88, 270 88, 270 98" fill="#56018F" />
          <rect x="220" y="116" width="66" height="52" rx="8" fill="#1D162C" stroke="#56018F" strokeWidth="1.5" />
          <circle cx="253" cy="136" r="9" fill="#56018F" />
          <path d="M238 158 C238 149, 268 149, 268 158" fill="#3A1C59" />
        </svg>
      );

    case "cli":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="24" y="20" width="272" height="160" rx="10" fill="#0D0A14" stroke="#7E35BA" strokeWidth="1.5" />
          <rect x="24" y="20" width="272" height="24" rx="10" fill="#1B1429" />
          <circle cx="40" cy="32" r="3.5" fill="#B8FF00" />
          <circle cx="52" cy="32" r="3.5" fill="#8C45CA" />
          <circle cx="64" cy="32" r="3.5" fill="#56018F" />
          <text x="40" y="68" fill="#B8FF00" fontSize="11" fontFamily="monospace">$ sciprocess run --workers=16</text>
          <text x="40" y="90" fill="#B9B0C7" fontSize="10" fontFamily="monospace">Carregando 4.8M registros...</text>
          <rect x="40" y="102" width="220" height="8" rx="4" fill="#231936" />
          <rect x="40" y="102" width="184" height="8" rx="4" fill="#B8FF00" />
          <text x="40" y="130" fill="#9E8FB5" fontSize="10" fontFamily="monospace">Throughput: 612k linhas/s</text>
          <text x="40" y="148" fill="#B8FF00" fontSize="10" fontFamily="monospace">OK: pipeline concluído em 7.8s</text>
          <rect x="40" y="158" width="8" height="11" fill="#B8FF00" />
        </svg>
      );

    case "tracker":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="20" y="18" width="280" height="164" rx="10" fill="#14101D" stroke="#7E35BA" strokeWidth="1.5" />
          <rect x="34" y="34" width="76" height="132" rx="6" fill="#1D162C" />
          <rect x="122" y="34" width="76" height="132" rx="6" fill="#1D162C" />
          <rect x="210" y="34" width="76" height="132" rx="6" fill="#1D162C" />
          <rect x="42" y="44" width="44" height="7" rx="3.5" fill="#8C45CA" />
          <rect x="42" y="60" width="60" height="28" rx="4" fill="#2A1F40" />
          <rect x="42" y="96" width="60" height="28" rx="4" fill="#2A1F40" />
          <rect x="130" y="44" width="52" height="7" rx="3.5" fill="#B8FF00" />
          <rect x="130" y="60" width="60" height="34" rx="4" fill="#352052" stroke="#B8FF00" strokeWidth="1" />
          <rect x="130" y="102" width="60" height="24" rx="4" fill="#2A1F40" />
          <rect x="218" y="44" width="40" height="7" rx="3.5" fill="#8C45CA" />
          <rect x="218" y="60" width="60" height="24" rx="4" fill="#2A1F40" />
          <rect x="218" y="92" width="60" height="24" rx="4" fill="#2A1F40" />
          <rect x="218" y="124" width="60" height="24" rx="4" fill="#2A1F40" />
        </svg>
      );

    case "health":
      return (
        <svg viewBox="0 0 320 200" className={styles.svg} aria-hidden="true">
          <rect x="62" y="20" width="84" height="160" rx="16" fill="#120E1A" stroke="#B8FF00" strokeWidth="1.5" />
          <rect x="74" y="40" width="60" height="44" rx="8" fill="#1F1630" />
          <path d="M80 66 L94 66 L100 52 L108 74 L114 62 L128 62" fill="none" stroke="#B8FF00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="74" y="94" width="60" height="24" rx="6" fill="#261B3B" />
          <rect x="74" y="126" width="60" height="36" rx="6" fill="#56018F" />
          <rect x="174" y="20" width="84" height="160" rx="16" fill="#F4F1F8" stroke="#7E35BA" strokeWidth="1.5" />
          <circle cx="216" cy="70" r="24" fill="none" stroke="#DDD2EE" strokeWidth="7" />
          <circle cx="216" cy="70" r="24" fill="none" stroke="#56018F" strokeWidth="7" strokeDasharray="112 45" strokeLinecap="round" />
          <rect x="186" y="108" width="60" height="12" rx="4" fill="#D5C6EC" />
          <rect x="186" y="128" width="44" height="10" rx="4" fill="#E6DDF3" />
          <rect x="186" y="148" width="60" height="16" rx="5" fill="#1A1328" />
        </svg>
      );
  }
}

export function ProjectPreview({
  kind,
  title,
  imageSrc,
}: ProjectPreviewProps) {
  if (imageSrc) {
    return (
      <div className={`${styles.frame} ${styles.imageFrame}`}>
        <Image
          src={imageSrc}
          alt={`Prévia visual do projeto ${title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={styles.image}
        />
      </div>
    );
  }

  return (
    <div
      className={styles.frame}
      role="img"
      aria-label={`Prévia visual do projeto ${title}`}
    >
      <div className={styles.artwork}>{renderArtwork(kind)}</div>
    </div>
  );
}
