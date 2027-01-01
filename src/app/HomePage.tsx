import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { homeCopy } from "@/i18n/home";
import { LOCALE_INFO, localeAlternates, localePath, type Locale } from "@/i18n/locales";
import DiscoveryPreview from "./DiscoveryPreview";
import LanguageLink from "./LanguageLink";
import styles from "./launch.module.css";

export function homeMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description } = homeCopy[locale];
  return {
    title,
    description,
    alternates: localeAlternates("/", locale),
    openGraph: { title, description, type: "website", locale: LOCALE_INFO[locale].openGraph },
  };
}

/** The landing page, shared by / and /fr. */
export default function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  return (
    <div className={styles.page} lang={LOCALE_INFO[locale].tag}>
      <header className={styles.header}>
        <Link href={localePath("/", locale)} className={styles.wordmark} aria-label={copy.homeLabel}>SRVN</Link>
        <div className={styles.headerLinks}>
          <LanguageLink path="/" locale={locale} />
          <Link href={localePath("/support", locale)}>{copy.contact}</Link>
          <a href="https://www.instagram.com/srvnapp/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Image src="/download/instagram.png" alt="" width={28} height={28} />
            <span>Instagram</span>
          </a>
        </div>
      </header>
      <main className={styles.hero}>
        <div className={styles.content}>
          <h1>{copy.heading}</h1>
          <p>{copy.intro}<br />{copy.description}</p>
          <div className={styles.stores}>
            <a href="https://apps.apple.com/ca/app/srvn/id6799549554">
              <Image src={locale === "fr" ? "/download/apple-fr-ca.svg" : "/download/apple-en-us.svg"}
                alt={copy.apple} width={locale === "fr" ? 127 : 120} height={40} />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.srvnapp.srvn">
              <Image src={`/download/google-${locale}.png`} alt={copy.google} width={646} height={192} unoptimized />
            </a>
          </div>
        </div>
        <DiscoveryPreview prompt={copy.prompt} alt={copy.preview} />
      </main>
      <footer className={styles.footer}>
        <p>{copy.tagline}</p>
        <nav aria-label={copy.footerLabel}>
          <Link href={localePath("/terms", locale)}>{copy.terms}</Link>
          <Link href={localePath("/privacy", locale)}>{copy.privacy}</Link>
          <Link href={localePath("/support", locale)}>{copy.contact}</Link>
        </nav>
      </footer>
    </div>
  );
}
