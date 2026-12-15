import type { Locale } from "./i18n";

/** Machine-readable date for `<time datetime>` and JSON-LD. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Full ISO timestamp for schema.org. */
export function isoDateTime(date: Date): string {
  return date.toISOString();
}

/** Human date for the post list and article headers. */
export function formatDate(date: Date, lang: Locale): string {
  const locale = lang === "es" ? "es-ES" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
