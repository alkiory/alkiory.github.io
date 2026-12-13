import type { Lang } from "../data/i18n";
import { translations } from "../data/i18n";

/** Machine-readable date for `<time datetime>` and JSON-LD. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Full ISO timestamp for schema.org. */
export function isoDateTime(date: Date): string {
  return date.toISOString();
}

/**
 * Human date for the index rows and the post rail. Short month names
 * keep the left rail narrow without a second label.
 */
export function formatDate(date: Date, lang: Lang): string {
  const locale = lang === "es" ? "es-ES" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatLongDate(date: Date, lang: Lang): string {
  const locale = lang === "es" ? "es-ES" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function readingLabel(minutes: number, lang: Lang): string {
  return `${minutes} ${translations[lang].blog.readingTime}`;
}
