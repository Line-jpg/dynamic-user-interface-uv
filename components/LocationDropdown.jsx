"use client";

import { useEffect, useRef, useState } from "react";
import { LOCATIONS } from "@/lib/locations";
import { useUv } from "./UvContext";
import styles from "./LocationDropdown.module.css";

export default function LocationDropdown() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const { locationKey, setLocationKey } = useUv();
  const selectedLocation = LOCATIONS[locationKey];

  useEffect(() => {
    if (!open) return;

    function closeOnOutsideClick(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function chooseLocation(key) {
    setLocationKey(key);
    setOpen(false);
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        className={styles.trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="location-options"
        aria-label={`Vælg lokation. Nuværende lokation: ${selectedLocation.name}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.pinIcon}>
          <img src="/figma/location-pin.svg" alt="" width="11.2" height="19.6" />
        </span>
        <span>{selectedLocation.name}</span>
      </button>

      {open && (
        <div className={styles.menu}>
          <p className={styles.menuLabel} id="location-label">Vælg lokation</p>
          <div id="location-options" className={styles.options} role="listbox" aria-labelledby="location-label">
            {Object.entries(LOCATIONS).map(([key, location]) => (
              <button
                key={key}
                type="button"
                className={`${styles.option} ${locationKey === key ? styles.selected : ""}`}
                role="option"
                aria-selected={locationKey === key}
                onClick={() => chooseLocation(key)}
              >
                <span>{location.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
