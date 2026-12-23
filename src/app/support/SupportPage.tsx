import type { Metadata } from "next";
import Link from "next/link";
import { LOCALE_INFO, localeAlternates, localePath, type Locale } from "@/i18n/locales";
import { supportCopy } from "@/i18n/support";
import LanguageLink from "../LanguageLink";
import SupportForm from "./SupportForm";

export function supportMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description } = supportCopy[locale];
  return {
    title,
    description,
    alternates: localeAlternates("/support", locale),
    openGraph: {
      title,
      description,
      type: "website",
      locale: LOCALE_INFO[locale].openGraph,
      images: locale === "en" ? "/opengraph-image" : `/${locale}/opengraph-image`,
    },
  };
}

/** The support page, shared by /support and /support/fr. */
export default function SupportPage({ locale }: { locale: Locale }) {
  const copy = supportCopy[locale];
  return (
    <div className="container" lang={LOCALE_INFO[locale].tag}>
      <nav>
        <Link className="nav-logo" href={localePath("/", locale)}>
          SRVN
        </Link>
        <Link className="back-link" href={localePath("/", locale)}>
          {copy.back}
        </Link>
      </nav>

      <main className="legal">
        <header className="legal-header">
          <h1>{copy.title}</h1>
          <p className="legal-meta">
            <LanguageLink path="/support" locale={locale} />
          </p>
          {copy.intro}
        </header>

        <SupportForm locale={locale} />

        {copy.questions}
      </main>

      <footer>
        &copy; 2026 SRVN Digital Inc. &nbsp;&middot;&nbsp;
        <Link href={localePath("/terms", locale)}>{copy.terms}</Link> &nbsp;&middot;&nbsp;
        <Link href={localePath("/privacy", locale)}>{copy.privacy}</Link> &nbsp;&middot;&nbsp;
        <Link href={localePath("/support", locale)}>{copy.contact}</Link>
      </footer>
    </div>
  );
}
