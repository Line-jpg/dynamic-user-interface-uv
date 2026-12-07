"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./UvHelpDialog.module.css";

const LEVELS = [
  { range: "0-2: Lav", advice: "Lille risiko for solskoldning.", icon: "uv-risk-low.svg" },
  { range: "3-5: Moderat", advice: "Søg skygge, og beskyt huden.", icon: "uv-risk-moderate.svg" },
  { range: "6-7: Høj", advice: "Brug hat, tøj og solcreme.", icon: "uv-risk-high.svg" },
  { range: "8-10: Meget høj", advice: "Begræns tiden i direkte sol.", icon: "uv-risk-very-high.svg" },
  { range: "11+: Ekstrem", advice: "Undgå direkte sol midt på dagen.", icon: "uv-risk-extreme.svg" },
];

export default function UvHelpDialog() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        className={styles.trigger}
        type="button"
        aria-label="Åbn UV-guide"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className={styles.triggerIcon}>
          <img src="/figma/nav-info.svg" alt="" width="24" height="24" />
        </span>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <section
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="uv-guide-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.introduction}>
              <p className={styles.eyebrow}>UV-GUIDE</p>
              <h2 className={styles.title} id="uv-guide-title">Sådan læser du UV-uret</h2>
              <p className={styles.body}>
                Tallet midt på uret viser UV-indekset ved klokkeslættet lige under. Kurven under uret viser, hvornår UV-indekset topper i løbet af dagen.
              </p>
            </header>

            <section className={styles.scale} aria-labelledby="uv-scale-title">
              <div className={styles.scaleIntroduction}>
                <h2 className={styles.scaleTitle} id="uv-scale-title">Hvad betyder UV-indekset?</h2>
                <p className={styles.body}>
                  Jo højere tal, desto hurtigere kan huden blive solskoldet. Brug solbeskyttelse fra UV 3.
                </p>
              </div>
              <div className={styles.levels}>
                {LEVELS.map((level) => (
                  <div className={styles.level} key={level.range}>
                    <div className={styles.badge}>
                      <img src={`/figma/${level.icon}`} alt="" width="12" height="12" />
                      <span>{level.range}</span>
                    </div>
                    <p className={styles.advice}>{level.advice}</p>
                  </div>
                ))}
              </div>
            </section>

            <button
              ref={closeRef}
              className={styles.closeButton}
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              Luk
            </button>
          </section>
        </div>
      )}
    </>
  );
}
