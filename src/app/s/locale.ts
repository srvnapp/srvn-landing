import { headers } from "next/headers";
import { localeFromAcceptLanguage, matchLocale, type Locale } from "@/i18n/locales";

/**
 * Language of a shared-link page. The link is the same for everyone and the sender
 * can't know the recipient's language, so follow the browser unless ?lang= is set.
 */
export async function getShareLocale(lang?: string | string[]): Promise<Locale> {
  const chosen = typeof lang === "string" ? matchLocale(lang) : null;
  return chosen ?? localeFromAcceptLanguage((await headers()).get("accept-language"));
}
