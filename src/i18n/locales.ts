/** Website languages. To add one: extend LOCALES, then TypeScript lists the missing copy. */
export const LOCALES = ["en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

/** `tag` is the exact variant we write, used for lang attributes; `name` is shown in the switch. */
export const LOCALE_INFO: Record<Locale, { tag: string; openGraph: string; name: string }> = {
  en: { tag: "en", openGraph: "en_GB", name: "English" },
  fr: { tag: "fr-CA", openGraph: "fr_CA", name: "Français" },
};

type LocalizedPath = "/" | "/support" | "/terms" | "/privacy";

/** English keeps the original URL; other languages add a suffix, as /terms/fr already does. */
export function localePath(path: LocalizedPath, locale: Locale): string {
  if (locale === "en") return path;
  return path === "/" ? `/${locale}` : `${path}/${locale}`;
}

/** hreflang links, so search engines offer each visitor the right version. */
export function localeAlternates(path: LocalizedPath, locale: Locale) {
  return {
    canonical: localePath(path, locale),
    languages: {
      ...Object.fromEntries(LOCALES.map((item) => [item, localePath(path, item)])),
      "x-default": path,
    },
  };
}

/** Match any regional variant (fr-FR, en-US) to the one version we offer. */
export function matchLocale(value: string | null | undefined): Locale | null {
  const language = value?.trim().toLowerCase().split("-")[0];
  return LOCALES.find((locale) => locale === language) ?? null;
}

/** Highest-preference supported language in an Accept-Language header, otherwise English. */
export function localeFromAcceptLanguage(header: string | null): Locale {
  const preferences = (header ?? "").split(",").map((part) => {
    const [tag, ...parameters] = part.split(";");
    const quality = parameters.map((item) => item.trim()).find((item) => item.startsWith("q="));
    return { locale: matchLocale(tag), quality: quality ? Number(quality.slice(2)) : 1 };
  });
  // The sort is stable, so equal preferences keep the browser's order.
  return preferences
    .filter(({ locale, quality }) => locale && quality > 0)
    .sort((a, b) => b.quality - a.quality)[0]?.locale ?? "en";
}
