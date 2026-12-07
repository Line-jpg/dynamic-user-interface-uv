import Navbar from "@/components/Navbar";
import ReactiveGradient from "@/components/ReactiveGradient";
import Screen from "@/components/Screen";
import SunLogo from "@/components/SunLogo";
import TodayUv from "@/components/TodayUv";
import WeekDataExample from "@/components/WeekDataExample";
import LocationDropdown from "@/components/LocationDropdown";
import UvHelpDialog from "@/components/UvHelpDialog";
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
          <h1 className={styles.title}>UV Index i dag</h1>

          {/* Clock og risikoinformation med data fra OpenUV */}
          <TodayUv />

          {/* Statisk ugegraf som eksempel — uden API-kald */}
          <div className={styles.weekForecast}>
            <h1 className={styles.title}>Dagssoversigt</h1>
            <WeekDataExample />
          </div>
        </div>

        <UvHelpDialog />

        {/* smiley-orbit */}
        <SunLogo className={styles.sunLogo} />
      </Screen>

      <Navbar />
    </>
  );
}
