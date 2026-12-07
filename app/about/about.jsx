import AboutTheApp from "@/components/AboutTheApp";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Screen from "@/components/Screen";
import SunLogo from "@/components/SunLogo";
import styles from "./about.module.css";

/** Om appen ("about" i Figma, 402 × 1139 px). */
export default function About() {
  return (
    <>
      <Screen minHeight={1139} tone="cream">
        <PageHeader title="Om appen" />

        <AboutTheApp />

        {/* SunLogo/Default */}
        <SunLogo className={styles.sunLogo} />
      </Screen>

      <Navbar />
    </>
  );
}
