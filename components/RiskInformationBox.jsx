import shared from "@/styles/shared.module.css";
import styles from "./RiskInformationBox.module.css";

/** Risikoniveau og råd vist i samme rækkefølge som Figma-designet. */
export default function RiskInformationBox({ advice, level, className = "" }) {
  return (
    <section aria-label="Info om risiko" className={`${shared.glassPanel} ${styles.box} ${className}`}>
      <p className={styles.riskBadge}>{level}</p>
      <p className={styles.advice}>{advice}</p>
    </section>
  );
}
