import styles from "./AboutTheApp.module.css";

/** Ét kort på Om appen: titel og tekst i samme stil som kortene på Solsikkerhed og Indstillinger. */
function InfoCard({ title, minHeight, children }) {
  return (
    <section className={styles.card} style={{ minHeight }}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.text}>{children}</div>
    </section>
  );
}

/** Kortene på Om appen ("about" i Figma): hvem der har lavet appen, og hvor UV-indekset kommer fra. */
export default function AboutTheApp() {
  return (
    <div className={styles.cards}>
      <InfoCard title="Om appen" minHeight={214}>
        <p>
          Dette er en skoleopgave udarbejdet i forbindelse med faget Dynamic User Interface på
          Multimediedesigner-uddannelsen ved Erhvervsakademi Aarhus af tre studerende.
        </p>
      </InfoCard>

      {/* Titlen står sådan i Figma-designet */}
      <InfoCard title="Push Notifikationer" minHeight={368}>
        <p>
          UV-indekset i denne app er baseret på den daglige vejrudsigt fra Det Danske Meteorologiske Institut
          (EUMETSAT-O3MSAF).
          <br />
          Vær opmærksom på, at vejret – herunder skydækket – kan afvige fra prognosen.
        </p>
        <p>
          UV-INDEKS-appen måler ikke det faktiske UV-indeks og er udelukkende ment som en vejledning.
          <br />
          Det er derfor vigtigt, at du altid vurderer dit behov for solbeskyttelse ud fra den aktuelle vejrsituation og
          din hudtype.
        </p>
      </InfoCard>
    </div>
  );
}
