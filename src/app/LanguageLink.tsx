import Link from "next/link";
import { LOCALES, LOCALE_INFO, localePath, type Locale } from "@/i18n/locales";

/** Links to the same page in the other language, named in that language. */
export default function LanguageLink({ path, locale }: { path: "/" | "/support"; locale: Locale }) {
  return LOCALES.filter((item) => item !== locale).map((item) => {
    const { tag, name } = LOCALE_INFO[item];
    return <Link key={item} href={localePath(path, item)} lang={tag} hrefLang={tag}>{name}</Link>;
  });
}
