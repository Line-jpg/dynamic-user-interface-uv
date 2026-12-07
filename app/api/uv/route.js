import { connection } from "next/server";
import {
  CDN_CACHE_OK,
  errorResponse,
  fetchDayForecast,
  hasApiKey,
  missingKeyResponse,
  todayIn,
} from "@/lib/openuv";
import { DEFAULT_LOCATION_KEY, LOCATIONS } from "@/lib/locations";

// Dagens UV-prognose time for time (bruges af uret og kasserne på forsiden).

export async function GET(request) {
  // Ruten skal køre ved hver forespørgsel (ikke ved build), fordi "i dag" ændrer sig.
  await connection();

  if (!hasApiKey()) return missingKeyResponse();

  const requestedLocation = new URL(request.url).searchParams.get("location") || DEFAULT_LOCATION_KEY;
  const location = LOCATIONS[requestedLocation];
  if (!location) {
    return Response.json({ error: "Ukendt lokation." }, { status: 400 });
  }

  const { name, lat, lng, timeZone } = location;
  const date = todayIn(timeZone);
  const { points, error } = await fetchDayForecast(lat, lng, timeZone, date, true);
  if (error) return errorResponse("Kunne ikke hente UV-data fra OpenUV.", error);

  const max = points.reduce((best, p) => (p.uv > best.uv ? p : best), { uv: 0, minutes: 0 });
  return Response.json({ location: name, timeZone, date, points, max }, { headers: CDN_CACHE_OK });
}
