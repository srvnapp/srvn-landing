import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { homeCopy } from "@/i18n/home";
import { LOCALE_INFO, localeAlternates, localePath, type Locale } from "@/i18n/locales";
import DiscoveryPreview from "./DiscoveryPreview";
import LanguageLink from "./LanguageLink";
import styles from "./launch.module.css";

export function homeMetadata(locale: Locale): Metadata {
  const { metaTitle: title, intro: description } = homeCopy[locale];
  return {
    title,
    description,
    alternates: localeAlternates("/", locale),
    openGraph: { title, description, type: "website", locale: LOCALE_INFO[locale].openGraph },
  };
}

type HomeProps = { locale: Locale };

function StoreBadges({ locale }: HomeProps) {
  const copy = homeCopy[locale];
  return (
    <div className={styles.stores}>
      <a href="https://apps.apple.com/ca/app/srvn/id6799549554">
        <Image
          src={locale === "fr" ? "/download/apple-fr-ca.svg" : "/download/apple-en-us.svg"}
          alt={copy.apple}
          width={locale === "fr" ? 127 : 120}
          height={40}
          unoptimized
        />
      </a>
      <a href="https://play.google.com/store/apps/details?id=com.srvnapp.srvn">
        <Image
          src={`/download/google-${locale}.png`}
          alt={copy.google}
          width={646}
          height={192}
          unoptimized
        />
      </a>
    </div>
  );
}

function StudioPreview({ alt }: { alt: string }) {
  const venue = "Zestora Kitchen";
  return (
    <div className={styles.artwork} role="img" aria-label={alt}>
      <Image src="/app-preview/studio.webp" width={1536} height={1024} unoptimized preload alt="" />
      <div className={styles.venueScreen}>
        <Image src="/app-preview/zestora-kitchen.webp" fill unoptimized loading="eager" alt="" />
        <span className={styles.venueTitle}>{venue}</span>
      </div>
      <div className={styles.feedScreen}>
        <Image src="/app-preview/zestora-feed.webp" fill unoptimized loading="eager" alt="" />
        <span className={styles.venueLocation}>{venue}</span>
        <span className={`${styles.venueLocation} ${styles.second}`}>{venue}</span>
      </div>
    </div>
  );
}

function CommunityPreview({ alt }: { alt: string }) {
  return (
    <div className={styles.cards} role="img" aria-label={alt}>
      <svg
        viewBox="0 0 200 97"
        aria-hidden="true"
        className={styles.plane}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M5 84Q69 88 119 49" strokeDasharray="3 9" />
        <path d="M120 32 191 4 171 71 152 50 145 74 138 42Z M139 42 191 4 152 50M145 74 159 58" />
      </svg>
      <svg
        aria-hidden="true"
        className={styles.trail}
        viewBox="0 0 208 114"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path d="M199 76C152 121 59 98 47 58" strokeDasharray="3 9" />
        <path d="M46 61C-32 26 23 -22 40 22C52 -25 106 22 46 61Z" strokeWidth="3" />
      </svg>
      <div className={`${styles.clip} ${styles.friend}`}>
        <Image src="/app-preview/community-review.webp" fill unoptimized alt="" />
      </div>
      <div className={`${styles.clip} ${styles.profile}`}>
        <Image src="/app-preview/community-profile.webp" fill unoptimized alt="" />
      </div>
    </div>
  );
}

function ReviewPreview({ alt }: { alt: string }) {
  return (
    <div className={styles.scene} role="img" aria-label={alt}>
      <div className={styles.device}>
        <div className={styles.frame}>
          <Image src="/app-preview/add-review.webp" fill unoptimized alt="" />
        </div>
      </div>
      <svg
        aria-hidden="true"
        className={styles.doodle}
        viewBox="0 0 120 108"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M109 6C58 2 33 42 49 53S75 28 44 35C21 40 13 76 28 99m-18-16 19 17 4-24" />
      </svg>
      <div className={`${styles.clip} ${styles.saved}`}>
        <Image src="/app-preview/saved-spot.webp" fill unoptimized alt="" />
      </div>
    </div>
  );
}

export default function HomePage({ locale }: HomeProps) {
  const copy = homeCopy[locale];
  return (
    <div className={styles.page} lang={LOCALE_INFO[locale].tag}>
      <header>
        <Link href={localePath("/", locale)} className={styles.brand} aria-label={copy.homeLabel}>
          SRVN
        </Link>
        <nav className={styles.links}>
          <LanguageLink path="/" locale={locale} />
          <Link href={localePath("/support", locale)}>{copy.contact}</Link>
          <a
            className={styles.insta}
            href="https://www.instagram.com/srvnapp/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Image src="/download/instagram.png" alt="" width={28} height={28} />
            <span>Instagram</span>
          </a>
        </nav>
      </header>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1>{copy.heading}</h1>
            <p>{copy.intro}</p>
            <StoreBadges locale={locale} />
          </div>
          <StudioPreview alt={copy.heroPreview} />
          <a className={styles.more} href="#friends">
            <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none">
              <path d="M12 3v17m-7-7 7 7 7-7" />
            </svg>
            {copy.explore}
          </a>
        </section>
        <section id="friends" className={styles.friends}>
          <div className={styles.label}>{copy.friends.label}</div>
          <h2>{copy.friends.heading}</h2>
          <p>{copy.friends.description}</p>
          <CommunityPreview alt={copy.friends.preview} />
        </section>
        <section id="track" className={`${styles.feature} ${styles.track}`}>
          <div className={styles.copy}>
            <div className={styles.label}>{copy.track.label}</div>
            <h2>{copy.track.heading}</h2>
            <p>{copy.track.description}</p>
          </div>
          <ReviewPreview alt={copy.track.preview} />
        </section>
        <DiscoveryPreview copy={copy.discovery} />
        <section id="download" className={styles.download}>
          <h2>{copy.tagline}</h2>
          <StoreBadges locale={locale} />
        </section>
      </main>
      <footer>
        <p>SRVN</p>
        <nav aria-label={copy.footerLabel}>
          <Link href={localePath("/terms", locale)}>{copy.terms}</Link>
          <Link href={localePath("/privacy", locale)}>{copy.privacy}</Link>
          <Link href={localePath("/support", locale)}>{copy.contact}</Link>
        </nav>
      </footer>
    </div>
  );
}
