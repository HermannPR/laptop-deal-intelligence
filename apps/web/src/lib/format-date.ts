// Deterministic date formatting shared by server and client renders.
// Intl/toLocaleString output depends on the runtime time zone and ICU build,
// which made SSR and hydration disagree (React error #418). Only numeric
// parts come from Intl here; month names and separators are fixed strings.
const TIME_ZONE = "America/Mexico_City";
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
});

function parts(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  const map = Object.fromEntries(partsFormatter.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour) % 24,
    minute: map.minute.padStart(2, "0"),
  };
}

/** "7 ago" in Mexico City time. */
export function formatShortDate(value: string | Date): string {
  const p = parts(value);
  return `${p.day} ${MONTHS[p.month - 1]}`;
}

/** "7 ago 2026, 7:00 a.m." in Mexico City time. */
export function formatDateTime(value: string | Date): string {
  const p = parts(value);
  const hour12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
  const suffix = p.hour < 12 ? "a.m." : "p.m.";
  return `${p.day} ${MONTHS[p.month - 1]} ${p.year}, ${hour12}:${p.minute} ${suffix}`;
}
