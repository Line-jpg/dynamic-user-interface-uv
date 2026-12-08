"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { nowInMinutes, uvAtMinutes } from "@/lib/uv";
import { DEFAULT_LOCATION_KEY } from "@/lib/locations";

// Deler den aktuelle UV-værdi (på urets tidspunkt) mellem TodayUv og baggrunden.
const UvContext = createContext({
  uv: null,
  setUv: () => {},
  uvData: null,
  uvError: null,
});

export function UvProvider({ children }) {
  const [uv, setUv] = useState(null);
  const [uvData, setUvData] = useState(null);
  const [uvError, setUvError] = useState(null);
  const [locationKey, setLocationKey] = useState(DEFAULT_LOCATION_KEY);
  const isHighContrastUv =
    uv !== null && Math.round(uv) >= 10 && Math.round(uv) <= 12;
  useEffect(() => {
    let cancelled = false;
    setUvData(null);
    setUv(null);
    setUvError(null);
    fetch(`/api/uv?location=${encodeURIComponent(locationKey)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error ?? "Kunne ikke hente UV-data.");
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        const loadedAtMinutes = nowInMinutes(data.timeZone);
        setUvData({ ...data, loadedAtMinutes });
        setUv(uvAtMinutes(data.points, loadedAtMinutes));
      })
      .catch(() => {
        if (!cancelled) setUvError("Kunne ikke hente UV-data.");
      });
    return () => {
      cancelled = true;
    };
  }, [locationKey]);
  return (
    <UvContext.Provider
      value={{ uv, setUv, uvData, uvError, locationKey, setLocationKey }}
    >
      <div
        style={{
          display: "contents",
          "--uv-high-contrast-color": isHighContrastUv ? "#F6F4ED" : "#545454",
        }}
      >
        {children}
      </div>
    </UvContext.Provider>
  );
}

export function useUv() {
  return useContext(UvContext);
}
