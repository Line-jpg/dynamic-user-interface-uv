import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ReducedMotionSetting from "@/components/ReducedMotionSetting";
import Screen from "@/components/Screen";
import SettingsCard from "@/components/SettingsCard";
import SunLogo from "@/components/SunLogo";
import styles from "./settings.module.css";

/** Indstillinger ("settings" i Figma, 402 × 1139 px). */
export default function Settings() {
  return (
    <>
      <Screen minHeight={1139} tone="cream">
        <PageHeader title="Indstillinger" />

        <div className={styles.cards}>
          {/* Push Notifikationer */}
          <SettingsCard
            title="Push Notifikationer"
            settings={[
              "Hvis UV-indeks stiger over 3",
              "Personlige tips baseret på hudtype",
            ]}
            height={156}
          />

          {/* Lokation */}
          <SettingsCard
            title="Lokation"
            settings={["Appen må bruge din live lokation"]}
            height={132}
          />

          {/* Reduceret bevægelse: ikke i Figma, men beholdt, så animationer stadig kan slås fra i hele appen */}
          <ReducedMotionSetting />
        </div>

        {/* SunLogo/Default */}
        <SunLogo className={styles.sunLogo} />
      </Screen>

      <Navbar />
    </>
  );
}
