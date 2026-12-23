import Link from "next/link";
import Logo from "../Logo";
import { buildAppShareUrl, type ShareDestination } from "@/lib/sharing";
import type { SharingConfig } from "@/lib/sharing-config";
import { LOCALES, LOCALE_INFO, localePath, type Locale } from "@/i18n/locales";
import { sharingCopy } from "@/i18n/sharing";
import OpenAppLink from "./OpenAppLink";
import styles from "./sharing.module.css";

/** `path` is the shared link itself; without it (an invalid link) no language switch is shown. */
function ShareFrame({ locale, path, children }: { locale: Locale; path?: string; children: React.ReactNode }) {
  const copy = sharingCopy[locale];
  return (
    <div className={styles.shell} lang={LOCALE_INFO[locale].tag}>
      <nav className={styles.nav} aria-label={copy.navLabel}>
        <Link href={localePath("/", locale)} className="nav-logo" aria-label={copy.homeLabel} prefetch={false}>
          <Logo size={30} /> <span aria-hidden="true">SRVN</span>
        </Link>
        <div className={styles.navLinks}>
          {path && LOCALES.filter((item) => item !== locale).map((item) => (
            <Link key={item} className={styles.supportLink} href={`${path}?lang=${item}`} lang={LOCALE_INFO[item].tag} prefetch={false}>
              {LOCALE_INFO[item].name}
            </Link>
          ))}
          <Link className={styles.supportLink} href={localePath("/support", locale)} prefetch={false}>{copy.help}</Link>
        </div>
      </nav>
      <main className={styles.card}>{children}</main>
      <footer className={styles.footer}>
        <span>© 2026 SRVN Digital Inc.</span>
        <div>
          <Link href={localePath("/privacy", locale)} prefetch={false}>{copy.privacy}</Link>
          <Link href={localePath("/terms", locale)} prefetch={false}>{copy.terms}</Link>
        </div>
      </footer>
    </div>
  );
}

export default function SharePage({
  destination,
  config,
  locale,
}: {
  destination: ShareDestination;
  config: SharingConfig;
  locale: Locale;
}) {
  const { kind, token } = destination;
  const copy = sharingCopy[locale];
  const hasStore = Boolean(config.iosStoreUrl || config.androidStoreUrl);
  return (
    <ShareFrame locale={locale} path={`/s/${kind}/${token}`}>
      <div className={styles.shareMark} aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m8 10 8-5M8 14l8 5" />
          <circle cx="5" cy="12" r="3" /><circle cx="19" cy="4" r="3" /><circle cx="19" cy="20" r="3" />
        </svg>
      </div>
      <p className={styles.eyebrow}>{copy.eyebrow}</p>
      <h1 className={styles.heading}>
        {copy.headings[kind]}
      </h1>
      <p className={styles.intro}>
        {copy.intro}
      </p>

      <OpenAppLink href={buildAppShareUrl(config.appScheme, destination)} copy={copy.openApp} />
      <p className={styles.browserHelp}>
        {copy.browserHelp}
      </p>

      <section className={styles.downloadSection} aria-labelledby="download-heading">
        <h2 id="download-heading">{hasStore ? copy.getApp : copy.comingSoon}</h2>
        {!hasStore && (
          <p>{copy.comingSoonText}</p>
        )}
        {hasStore && (
          <div className={styles.downloadActions}>
            {config.iosStoreUrl && (
              <a className={styles.primaryLink} href={config.iosStoreUrl} rel="noreferrer noopener" referrerPolicy="no-referrer">
                {copy.downloadIos} <span aria-hidden="true">↗</span>
              </a>
            )}
            {config.androidStoreUrl && (
              <a className={styles.primaryLink} href={config.androidStoreUrl} rel="noreferrer noopener" referrerPolicy="no-referrer">
                {copy.downloadAndroid} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
        {hasStore && (!config.iosStoreUrl || !config.androidStoreUrl) && (
          <p className={styles.availability}>
            {config.iosStoreUrl ? copy.androidSoon : copy.iosSoon}
          </p>
        )}
      </section>

      <section className={styles.stepsSection} aria-labelledby="return-heading">
        <h2 id="return-heading">{copy.keepMessage}</h2>
        <p className={styles.returnInstruction}>
          {hasStore ? copy.returnInstruction : copy.returnInstructionUnreleased}
        </p>
        <ol className={styles.steps}>
          {copy.steps.map((step, index) => (
            <li key={step}><span>{index + 1}</span><p>{step}</p></li>
          ))}
        </ol>
      </section>

    </ShareFrame>
  );
}

export function InvalidSharePage({ locale }: { locale: Locale }) {
  const copy = sharingCopy[locale];
  return (
    <ShareFrame locale={locale}>
      <p className={styles.eyebrow}>{copy.eyebrow}</p>
      <h1 className={styles.heading}>{copy.invalidHeading}</h1>
      <p className={styles.intro}>
        {copy.invalidText}
      </p>
      <Link className={styles.primaryLink} href={localePath("/", locale)} prefetch={false}>{copy.goHome}</Link>
    </ShareFrame>
  );
}
