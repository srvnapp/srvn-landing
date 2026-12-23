import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { homeCopy } from "@/i18n/home";
import { LOCALE_INFO, localeAlternates, localePath, type Locale } from "@/i18n/locales";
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
        </div>
      </header>
      <main>
        <section className={styles.hero} aria-labelledby="launch-title">
          <h1 id="launch-title">{copy.heading}</h1>
          <p className={`nav-badge ${styles.status}`}><span className="nav-dot" aria-hidden="true" />{copy.status}</p>
          <p className={styles.description}>{copy.description}</p>
        </section>
        <section className={styles.gallery} aria-label={copy.galleryLabel}>
          {copy.previews.map((preview, index) => (
            <figure key={preview.image} className={styles.preview}>
              <figcaption>{preview.title}</figcaption>
              <Image src={`/app-preview/${preview.image}.png`} alt={preview.alt} width={1284} height={2778} sizes="(max-width: 600px) 86vw, (max-width: 1000px) 44vw, 23vw" loading={index === 0 ? "eager" : "lazy"} />
            </figure>
          ))}
        </section>
      </main>
      <footer className={styles.footer}>
        <p>{copy.tagline}</p>
        <nav aria-label={copy.footerLabel}><Link href={localePath("/terms", locale)}>{copy.terms}</Link><Link href={localePath("/privacy", locale)}>{copy.privacy}</Link><Link href={localePath("/support", locale)}>{copy.contact}</Link><a href="https://www.instagram.com/srvnapp/" target="_blank" rel="noopener noreferrer">Instagram</a></nav>
      </footer>
    </div>
  );
}
