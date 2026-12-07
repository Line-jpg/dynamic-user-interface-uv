import MinimiseExposure from "@/components/MinimiseExposure";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Screen from "@/components/Screen";
import SkinTypeSection from "@/components/SkinTypeSection";
import SunLogo from "@/components/SunLogo";
import UvConditions from "@/components/UvConditions";
import styles from "./sunsafety.module.css";

/** Solsikkerhed ("sun-safety" i Figma, 402 × 2003 px i Figma, her kortere). */
export default function SunSafety() {
  return (
    <>
      <Screen minHeight={1575} tone="cream">
        <PageHeader title="Solsikkerhed" />

        <div className={styles.content}>
          <div className={styles.sections}>
            {/* De tre fold-ud-kort */}
            <div className={styles.accordions}>
              <SkinTypeSection />
              <MinimiseExposure />
            </div>

            {/* Hvad betyder de forskellige UV forhold? */}
            <UvConditions />
          </div>

          {/* Hover orbit / Preview */}
          <SunLogo />
        </div>
      </Screen>

      <Navbar />
    </>
  );
}
