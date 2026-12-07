"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { nowInMinutes, uvAtMinutes } from "@/lib/uv";

// Deler den aktuelle UV-værdi (på urets tidspunkt) mellem TodayUv og baggrunden.
const UvContext = createContext({ uv: null, setUv: () => {}, uvData: null, uvError: null });

export function UvProvider({ children }) {
  const [uv, setUv] = useState(null);
  const [uvData, setUvData] = useState(null);
  const [uvError, setUvError] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/uv")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Kunne ikke hente UV-data.");
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        const loadedAtMinutes = nowInMinutes(data.timeZone);
        setUvData({ ...data, loadedAtMinutes });
        setUv(uvAtMinutes(data.points, loadedAtMinutes));
      })
      .catch(() => {
        setUvError("Kunne ikke hente UV-data.");
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return <UvContext.Provider value={{ uv, setUv, uvData, uvError }}>{children}</UvContext.Provider>;
}

export function useUv() {
  return useContext(UvContext);
}
