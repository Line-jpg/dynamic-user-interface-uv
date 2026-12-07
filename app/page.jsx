import Navbar from "@/components/Navbar";
import ReactiveGradient from "@/components/ReactiveGradient";
import Screen from "@/components/Screen";
import SunLogo from "@/components/SunLogo";
import TodayUv from "@/components/TodayUv";
import WeekDataExample from "@/components/WeekDataExample";
import LocationDropdown from "@/components/LocationDropdown";
import styles from "./page.module.css";

/** Forsiden ("front-page" i Figma, 402 × 1599 px). */
export default function Forside() {
  return (
    <>
      {/* Levende baggrund, der skifter farve efter UV på urets tidspunkt */}
      <Screen minHeight={1599} tone="white" background={<ReactiveGradient />}>
        <div className={styles.content}>
          <LocationDropdown />

          {/* front-page-title */}
          <h1 className={styles.title}>
            UV Index i dag
          </h1>
          {/* front-page-information */}
          <p className={styles.intro}>
            Sådan kommer din dag i solen, til at se ud.
          </p>

          {/* Clock og risikoinformation med data fra OpenUV */}
          <TodayUv />

          {/* Statisk ugegraf som eksempel — uden API-kald */}
          <div className={styles.weekForecast}>
            <WeekDataExample />
          </div>
        </div>

        {/* smiley-orbit */}
        <SunLogo className={styles.sunLogo} />
      </Screen>

      <Navbar />
    </>
  );
}
