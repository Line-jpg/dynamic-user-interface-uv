"use client";

import { useId, useState } from "react";
import Svg from "./Svg";
import styles from "./Accordion.module.css";

/** Pilen i et fold-ud-kort: ned når kortet er lukket, op når det er åbent. */
export function AccordionChevron({ open }) {
  return (
    <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} aria-hidden="true">
      <span className={styles.chevronArt}>
        <Svg name={open ? "accordion-chevron-up" : "accordion-chevron-down"} layout="block" />
      </span>
    </span>
  );
}

/**
 * Fold-ud-kort ("Accordion" i Figma). Klik på toppen for at åbne og lukke.
 * `title` er teksten i toppen, `children` vises, når kortet er åbent.
 */
export default function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <section className={styles.card}>
      <button
        type="button"
        className={styles.header}
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((value) => !value)}
      >
        <h2 className={styles.title}>{title}</h2>
        <AccordionChevron open={open} />
      </button>
      <div id={contentId} className={styles.content} hidden={!open}>
        {children}
      </div>
    </section>
  );
}

export { styles as accordionStyles };
