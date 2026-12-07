import styles from "./Screen.module.css";

/**
 * Mobil-ramme (402 px) med plads til navbaren nederst.
 * tone="white" giver forsidens næsten hvide bund, tone="cream" Solsikkerheds lyse sandfarve (standard er lysegrå).
 * `background` er valgfri og lægges bag indholdet (bruges af forsidens UV-baggrund).
 */
export default function Screen({ children, minHeight, tone = "grey", background = null }) {
  const toneClass = { white: styles.screenWhite, cream: styles.screenCream }[tone];
  const className = toneClass ? `${styles.screen} ${toneClass}` : styles.screen;

  return (
    <main className={className} style={{ minHeight }}>
      {background}
      <div className={styles.content}>{children}</div>
    </main>
  );
}
