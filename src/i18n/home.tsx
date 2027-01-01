import type { ReactNode } from "react";
import type { Locale } from "./locales";

type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  homeLabel: string;
  heading: ReactNode;
  intro: string;
  description: string;
  apple: string;
  google: string;
  prompt: string;
  preview: string;
  tagline: string;
  footerLabel: string;
  terms: string;
  privacy: string;
  contact: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    metaTitle: "SRVN — Find your next great meal",
    metaDescription: "Find restaurants that fit your plans. Download SRVN for iPhone or Android.",
    homeLabel: "SRVN home",
    heading: <>Where to, <em>tonight?</em></>,
    intro: "Tell SRVN what you’re craving.",
    description: "Find restaurants that fit your plans.",
    apple: "Download on the App Store",
    google: "Get it on Google Play",
    prompt: "Find me sushi near the waterfront.",
    preview: "A search for sushi near the waterfront shows Miku Toronto on the map with an illustrative star rating.",
    tagline: "Good food starts with you.",
    footerLabel: "Footer",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    contact: "Contact",
  },
  fr: {
    metaTitle: "SRVN — Trouvez votre prochain coup de cœur",
    metaDescription: "Trouvez un restaurant qui convient à vos plans. Téléchargez SRVN sur iPhone ou Android.",
    homeLabel: "Accueil de SRVN",
    heading: <>On va où <em>ce soir ?</em></>,
    intro: "Dites à SRVN ce qui vous fait envie.",
    description: "Trouvez un resto qui convient à vos plans.",
    apple: "Télécharger dans l’App Store",
    google: "Disponible sur Google Play",
    prompt: "Des sushis au bord du lac à Toronto.",
    preview: "Une recherche de sushis au bord du lac affiche Miku Toronto sur la carte avec une note fictive.",
    tagline: "La bonne bouffe commence par vous.",
    footerLabel: "Pied de page",
    terms: "Conditions d’utilisation",
    privacy: "Politique de confidentialité",
    contact: "Nous joindre",
  },
};
