import type { ReactNode } from "react";
import type { Locale } from "./locales";

type SupportCopy = {
  metaTitle: string;
  metaDescription: string;
  back: string;
  title: string;
  intro: ReactNode;
  questions: ReactNode;
  terms: string;
  privacy: string;
  contact: string;
};

// The French menu path for deleting an account must match the app's own French labels.
export const supportCopy: Record<Locale, SupportCopy> = {
  en: {
    metaTitle: "Support — SRVN",
    metaDescription: "Get help with the SRVN app.",
    back: "← Back",
    title: "Support",
    intro: (
      <>
        <p>
          Have a question, found a bug, or want to share feedback? Send us a
          message below. We aim to reply within 2 business days.
        </p>
        <p>
          You can also email <a href="mailto:support@srvnapp.com">support@srvnapp.com</a>.
        </p>
      </>
    ),
    questions: (
      <>
        <section>
          <h2>I didn&rsquo;t receive my sign-in code</h2>
          <p>
            Codes can take up to a minute to arrive. Check that your phone
            number or email address is correct, and check your spam folder for
            email codes. The app shows when you can request a new code.
          </p>
        </section>

        <section>
          <h2>How do I control location access?</h2>
          <p>
            SRVN only uses your location while you&rsquo;re using the app, to
            show restaurants near you. You can turn it off under your device
            Settings → SRVN → Location, and browse by city instead.
          </p>
        </section>

        <section>
          <h2>How do I edit or remove a review?</h2>
          <p>Open the review from your profile to edit or delete it.</p>
        </section>

        <section>
          <h2>How do I delete my account?</h2>
          <p>
            In the app: <strong>Profile → Settings → Delete Account</strong>.
            You&rsquo;ll confirm with a one-time code, and your account data is
            removed from the service. If you can no longer access the app,
            email{" "}
            <a href="mailto:support@srvnapp.com">support@srvnapp.com</a> from
            the address on your account.
          </p>
        </section>

        <section>
          <h2>A restaurant&rsquo;s details are wrong</h2>
          <p>
            Restaurant information comes from third-party sources and the
            restaurants themselves. Tell us at{" "}
            <a href="mailto:support@srvnapp.com">support@srvnapp.com</a> and
            we&rsquo;ll look into it.
          </p>
        </section>
      </>
    ),
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    contact: "Contact",
  },
  fr: {
    metaTitle: "Soutien — SRVN",
    metaDescription: "Obtenez de l’aide avec l’application SRVN.",
    back: "← Retour",
    title: "Soutien",
    intro: (
      <>
        <p>
          Vous avez une question, avez trouvé un problème ou souhaitez nous faire
          part de vos commentaires? Écrivez-nous ci-dessous. Nous visons à
          répondre dans un délai de 2 jours ouvrables.
        </p>
        <p>
          Vous pouvez aussi écrire à <a href="mailto:support@srvnapp.com">support@srvnapp.com</a>.
        </p>
      </>
    ),
    questions: (
      <>
        <section>
          <h2>Je n’ai pas reçu mon code de connexion</h2>
          <p>
            La réception d’un code peut prendre jusqu’à une minute. Vérifiez que
            votre numéro de téléphone ou votre adresse courriel est exact, et
            regardez dans vos courriels indésirables. L’application indique
            quand vous pouvez demander un nouveau code.
          </p>
        </section>

        <section>
          <h2>Comment gérer l’accès à ma position?</h2>
          <p>
            SRVN utilise votre position seulement pendant que vous utilisez
            l’application, pour vous montrer des restaurants près de vous. Vous
            pouvez désactiver l’accès dans les réglages de votre appareil, sous
            SRVN → Localisation, et parcourir les restaurants par ville.
          </p>
        </section>

        <section>
          <h2>Comment modifier ou supprimer un avis?</h2>
          <p>Ouvrez l’avis à partir de votre profil pour le modifier ou le supprimer.</p>
        </section>

        <section>
          <h2>Comment supprimer mon compte?</h2>
          <p>
            Dans l’application&nbsp;: <strong>Profil → Paramètres → Supprimer le compte</strong>.
            Vous confirmerez avec un code à usage unique, et les données de votre
            compte seront retirées du service. Si vous n’avez plus accès à
            l’application, écrivez à{" "}
            <a href="mailto:support@srvnapp.com">support@srvnapp.com</a> à partir
            de l’adresse associée à votre compte.
          </p>
        </section>

        <section>
          <h2>Les renseignements d’un restaurant sont inexacts</h2>
          <p>
            Les renseignements sur les restaurants proviennent de tiers et des
            restaurants eux-mêmes. Écrivez-nous à{" "}
            <a href="mailto:support@srvnapp.com">support@srvnapp.com</a> et nous
            ferons les vérifications nécessaires.
          </p>
        </section>
      </>
    ),
    terms: "Conditions d’utilisation",
    privacy: "Politique de confidentialité",
    contact: "Nous joindre",
  },
};
