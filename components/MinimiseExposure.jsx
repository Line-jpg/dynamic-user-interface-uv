import Accordion from "./Accordion";
import styles from "./MinimiseExposure.module.css";

/** "Accordion / UV radiation" fra Figma: råd om, hvordan man mindsker UV-strålingen. */
export default function MinimiseExposure() {
  return (
    <Accordion title="Sådan mindsker du UV radiation">
      <div className={styles.body}>
        <p>
          Hvis du bruger solcreme kan du reducere din eksponering til solens UV radiation- dette forhindrer hudkræft og
          melanoma
        </p>
        <p className={styles.spacedAfter}>
          Hvis du stadig vil nyde solen, overvej at bruge solbeskyttelse i form af en løs langærmet t-shirt, solbriller og
          en hat.
        </p>
        <p className={styles.spacedAfter}>Husk at hydrere dig selv ved at drikke vand i løbet af dagen.</p>
        <p>
          For flere tips og information om UV eksponering og sol sikkerhed, besøg{" "}
          <a href="https://www.solkampagnen.dk" target="_blank" rel="noreferrer" className={styles.link}>
            www.solkampagnen.dk
          </a>
        </p>
      </div>
    </Accordion>
  );
}
