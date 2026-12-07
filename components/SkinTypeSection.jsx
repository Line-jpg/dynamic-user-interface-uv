"use client";

import { useId, useState } from "react";
import Accordion, { accordionStyles } from "./Accordion";
import Svg from "./Svg";
import { skinTypes } from "./skinTypes";
import styles from "./SkinTypeSection.module.css";

/** Det runde mærke med hudtypens tal (farven følger hudtypen). */
function SkinTypeBadge({ type, variant, onClick, selected }) {
  const style = { backgroundColor: type.color };
  if (!onClick) {
    return (
      <span className={`${styles.badge} ${styles[variant]}`} style={style}>
        {type.label}
      </span>
    );
  }
  return (
    <button
      type="button"
      className={`${styles.badge} ${styles[variant]}`}
      style={style}
      aria-label={`Vælg hudtype ${type.label}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {type.label}
    </button>
  );
}

/** "Hudtype" + mærke + beskrivelse. Bruges både til den valgte hudtype og i listen over alle. */
function SkinTypeDetails({ type, badgeVariant, onSelect, selected, className }) {
  return (
    <div className={className}>
      <div className={styles.typeHeader}>
        <p className={styles.typeLabel}>Hudtype</p>
        <span className={styles.typeBadgeSlot}>
          <SkinTypeBadge type={type} variant={badgeVariant} onClick={onSelect} selected={selected} />
        </span>
      </div>
      <p className={styles.typeDescription}>{type.description}</p>
    </div>
  );
}

/**
 * "Accordion / Din hudtype" og "Accordion / Personlige tips" fra Figma.
 * Den valgte hudtype deles af de to kort. Åbn "Læs om alle hudtyper" og klik på et tal for at vælge en anden hudtype.
 */
export default function SkinTypeSection() {
  const [selected, setSelected] = useState(1);
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const type = skinTypes.find((t) => t.id === selected);
  const otherTypes = skinTypes.filter((t) => t.id !== selected);

  return (
    <>
      {/* Accordion / Din hudtype */}
      <section className={accordionStyles.card}>
        {open ? (
          <button
            type="button"
            className={accordionStyles.header}
            aria-expanded="true"
            aria-controls={contentId}
            onClick={() => setOpen(false)}
          >
            <h2 className={accordionStyles.title}>Din hudtype</h2>
            <SkinTypeBadge type={type} variant="headerBadge" />
            <span className={styles.hudtypeChevron} aria-hidden="true">
              <Svg name="accordion-chevron-up-hudtype" />
            </span>
          </button>
        ) : (
          <>
            <div className={accordionStyles.header}>
              <h2 className={accordionStyles.title}>Din hudtype</h2>
              <SkinTypeBadge type={type} variant="headerBadge" />
            </div>
            <button
              type="button"
              className={styles.readAllRow}
              aria-expanded="false"
              aria-controls={contentId}
              onClick={() => setOpen(true)}
            >
              <span className={styles.readAllText}>Læs om alle hudtyper</span>
              <span className={styles.expandButton} aria-hidden="true">
                <Svg name="accordion-expand-button" />
              </span>
            </button>
          </>
        )}

        <div id={contentId} className={accordionStyles.content} hidden={!open}>
          {/* Din hudtype – detaljer */}
          <SkinTypeDetails type={type} badgeVariant="selectedBadge" className={styles.selectedPanel} />
        </div>
        {open && (
          /* hudtyper: de øvrige hudtyper, klik på et tal for at vælge det */
          <ul className={styles.typeList} aria-label="Alle hudtyper">
            {otherTypes.map((t) => (
              <li key={t.id}>
                <SkinTypeDetails
                  type={t}
                  badgeVariant="listBadge"
                  className={styles.listItem}
                  selected={false}
                  onSelect={() => setSelected(t.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Accordion / Personlige tips */}
      <Accordion title={`Personlige tips: Hudtype ${type.label}`}>
        <div className={styles.tipsPanel}>
          <div className={styles.tipsTitleGroup}>
            <h3 className={styles.tipsTitle}>Personlige tips til: Hudtype {type.label}</h3>
            <div className={styles.tipsUnderline} />
          </div>
          <ul className={styles.tipsList}>
            <li className={styles.tip}>
              For at mindske din sol eksponering, undgå solen i tidsrummet 12-15, og sørg altid for at benytte en
              vandfast solcreme med høj factor.
            </li>
            <li className={styles.tip}>
              Hvis du stadig vil nyde solen, overvej at bruge solbeskyttelse i form af en løs langærmet t-shirt,
              solbriller og en hat.
            </li>
            <li className={styles.tip}>Husk at hydrere dig selv ved at drikke vand i løbet af dagen.</li>
            <li className={styles.tip}>
              For flere tips og information om UV eksponering og sol sikkerhed, besøg{" "}
              <a href="https://www.solkampagnen.dk" target="_blank" rel="noreferrer" className={styles.link}>
                www.solkampagnen.dk
              </a>
            </li>
          </ul>
        </div>
      </Accordion>
    </>
  );
}

