"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatMinutes, uvAtMinutes, uvLevel } from "@/lib/uv";
import styles from "./Clock.module.css";

// Interaktivt UV-ur fra Figma ("Dynamic UI Eksamen – optimering", kodelag 3604:2624).
// Træk i skiven for at vælge et tidspunkt. Én omgang = 12 timer, to omgange = et døgn.
// Stregerne bliver længere, tykkere og gløder i risikofarven, jo højere UV'en er.
// Data hentes af forælderen (TodayUv via UvContext) og gives som props.

const MINUTES_PER_DAY = 24 * 60;
const MINUTES_PER_TURN = 12 * 60;

// De 60 streger rundt om uret. Hver er sin egen PNG fra Figma (let forskellige længder).
const TICK_ASSETS = [
  "124a5",
  "cc818",
  "2f174",
  "9f6d3",
  "62d10",
  "a6d1a",
  "24234",
  "e2cb8",
  "734d7",
  "97aec",
  "0088c",
  "fd47e",
  "b921b",
  "23f08",
  "ab397",
  "e92bc",
  "f4e24",
  "2600c",
  "b47ca",
  "15a7d",
  "3aebc",
  "b9287",
  "fc05d",
  "3a010",
  "893b8",
  "44593",
  "e3e14",
  "a4082",
  "0013d",
  "9b53e",
  "3eaa4",
  "3819b",
  "591ba",
  "b838b",
  "4f86d",
  "4542d",
  "0371e",
  "5de89",
  "e99be",
  "967fb",
  "9c768",
  "3fe98",
  "9d790",
  "cd2f4",
  "45431",
  "bd38c",
  "b85c2",
  "daf71",
  "48f70",
  "60710",
  "65604",
  "ee873",
  "0e65b",
  "20db9",
  "25d6d",
  "e084b",
  "23cce",
  "80153",
  "bc5ef",
  "83404",
];

// Risikofarver fra designet, sat på WHO-niveauerne fra lib/uv.js.
const LEVEL_COLORS = {
  Lav: "#13A300",
  Moderat: "#FFB800",
  Høj: "#FF711D",
  "Meget høj": "#FF0B0B",
  Ekstrem: "#D11EFF",
};
const NEUTRAL_COLOR = "#FFFFFF";

// UV 12 giver fuldt udslag i stregerne (som i designet).
const FULL_INTENSITY_UV = 12;

const wrapMinutes = (minutes) =>
  ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;

export default function Clock({
  uvData = null,
  uvError = null,
  initialMinutes = 0,
  onMinutesChange,
}) {
  const dialRef = useRef(null);
  const dragRef = useRef(null);
  // totalMinutes tæller videre forbi midnat, så skiven drejer den korte vej rundt i stedet for baglæns.
  const [totalMinutes, setTotalMinutes] = useState(() =>
    wrapMinutes(Math.round(initialMinutes)),
  );
  const minutes = wrapMinutes(totalMinutes);
  const [isDragging, setIsDragging] = useState(false);

  // Fortæl forælderen, hvilket tidspunkt uret står på, så kasserne og baggrunden kan følge med.
  useEffect(() => {
    onMinutesChange?.(minutes);
  }, [minutes, onMinutesChange]);

  const exactUv = uvData ? uvAtMinutes(uvData.points, minutes) : null;
  // WHO's skala bruger det afrundede UV-indeks, så tal og risikotekst altid passer sammen.
  const roundedUv = exactUv === null ? null : Math.round(exactUv);
  const level = roundedUv === null ? null : uvLevel(roundedUv);
  const uvColor = level ? LEVEL_COLORS[level] : NEUTRAL_COLOR;
  const uvIntensity =
    exactUv === null
      ? 0
      : Math.min(Math.max(exactUv, 0) / FULL_INTENSITY_UV, 1);
  const isVeryHighUv = roundedUv !== null && roundedUv >= 10 && roundedUv <= 12;
  const spikeColor = isVeryHighUv ? "#F6F4ED" : "#545454";
  const clockTextColor = isVeryHighUv ? "#F6F4ED" : "#545454";

  const uvValue = roundedUv ?? "–";
  const riskText = uvError
    ? "Ingen data"
    : level
      ? `${level} risiko`
      : "Henter…";
  const timeText = formatMinutes(minutes);

  // Skiven og prikken drejer én omgang pr. 12 timer.
  const rotation = (totalMinutes / MINUTES_PER_TURN) * 360;

  const ticks = useMemo(
    () =>
      TICK_ASSETS.map((asset, index) => {
        // Faste "tilfældige" tal pr. streg, så de ikke bevæger sig ens.
        const energy = 0.45 + ((index * 37) % 100) / 100;
        const jitter = ((index * 29) % 21) - 10;
        const tilt = ((index * 43) % 13) - 6;

        return (
          <span
            className={styles.tick}
            key={asset}
            style={{
              "--spike-offset": `${jitter * uvIntensity}px`,
              "--spike-scale": 1 + uvIntensity * energy * 1.15,
              "--spike-thickness": `${2 + uvIntensity * energy * 2.4}px`,
              "--spike-angle": `${tilt * uvIntensity}deg`,
              "--spike-glow": `${uvIntensity * 5}px`,
              transform: `rotate(${index * 6}deg)`,
            }}
          >
            <span
              className={styles.spike}
              aria-hidden="true"
              style={{
                "--spike-image": `url(/figma/clock-ticks/${asset}.png)`,
              }}
            />
          </span>
        );
      }),
    [uvIntensity],
  );

  function angleFromPointer(clientX, clientY) {
    const bounds = dialRef.current?.getBoundingClientRect();
    if (!bounds) return 0;
    return Math.atan2(
      clientY - (bounds.top + bounds.height / 2),
      clientX - (bounds.left + bounds.width / 2),
    );
  }

  function onPointerDown(event) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { angle: angleFromPointer(event.clientX, event.clientY) };
    setIsDragging(true);
  }

  function onPointerMove(event) {
    if (!dragRef.current) return;
    const currentAngle = angleFromPointer(event.clientX, event.clientY);
    let delta = currentAngle - dragRef.current.angle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    // Én hel omgang med fingeren = 12 timer, så prikken følger fingeren rundt.
    const minuteDelta = (delta / (Math.PI * 2)) * MINUTES_PER_TURN;
    dragRef.current.angle = currentAngle;
    dragRef.current.carry = (dragRef.current.carry ?? 0) + minuteDelta;
    const whole = Math.trunc(dragRef.current.carry);
    if (whole !== 0) {
      dragRef.current.carry -= whole;
      setTotalMinutes((current) => current + whole);
    }
  }

  function onPointerUp() {
    dragRef.current = null;
    setIsDragging(false);
  }

  function onKeyDown(event) {
    const step = event.shiftKey ? 60 : 5;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setTotalMinutes((current) => current + step);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setTotalMinutes((current) => current - step);
    }
    if (event.key === "Home") {
      event.preventDefault();
      setTotalMinutes((current) => current - wrapMinutes(current));
    }
  }

  return (
    <section
      className={styles.clock}
      aria-label="Interaktivt UV-ur"
      style={{
        "--uv-color": uvColor,
        "--uv-intensity": uvIntensity,
        "--spike-color": spikeColor,
        "--clock-text-color": clockTextColor,
      }}
    >
      <div
        className={styles.dial}
        ref={dialRef}
        role="slider"
        aria-label="Tidspunkt"
        aria-valuemin={0}
        aria-valuemax={MINUTES_PER_DAY - 1}
        aria-valuenow={minutes}
        aria-valuetext={`${timeText}, UV ${uvValue}, ${riskText}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className={`${styles.rotaryFace} ${isDragging ? styles.isDragging : ""}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {ticks}
        </div>
        <span className={`${styles.hour} ${styles.hour12}`} aria-hidden="true">
          12
        </span>
        <span className={`${styles.hour} ${styles.hour3}`} aria-hidden="true">
          3
        </span>
        <span className={`${styles.hour} ${styles.hour6}`} aria-hidden="true">
          6
        </span>
        <span className={`${styles.hour} ${styles.hour9}`} aria-hidden="true">
          9
        </span>
        <span
          className={`${styles.timeIndicator} ${isDragging ? styles.isDragging : ""}`}
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-hidden="true"
        >
          <span />
        </span>
      </div>

      <div className={styles.readout} aria-hidden="true">
        <p className={styles.eyebrow}>UV-INDEKS</p>
        <p className={styles.uvNumber}>{uvValue}</p>
        <p className={styles.risk}>{riskText}</p>
        <p className={styles.time}>{timeText}</p>
      </div>
    </section>
  );
}
