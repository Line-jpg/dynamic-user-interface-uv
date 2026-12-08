import Svg from "./Svg";
import styles from "./WeekDataExample.module.css";

/** Statisk ugegraf fra Figma — kun en illustration, uden live data. */
export default function WeekDataExample() {
  return (
    <section className={styles.example} aria-label="Eksempel på ugens UV-data">
      <div className={styles.times}>
        <div className={styles.timeGroup}>
          <p>UV starter</p>
          <p>kl. 08:45</p>
        </div>
        <div className={styles.timeGroup}>
          <p>UV slutter</p>
          <p>kl.17:13</p>
        </div>
      </div>
      <figure className={styles.graph}>
        <Svg
          name="week-data-example-graphite"
          layout="block"
          alt="Statisk eksempelgraf over UV-indekset gennem ugen, med en top omkring middag."
        />
      </figure>
    </section>
  );
}
