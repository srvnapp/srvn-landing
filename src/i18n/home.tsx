import type { ReactNode } from "react";
import type { Locale } from "./locales";

type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  homeLabel: string;
  heading: ReactNode;
  status: string;
  description: string;
  galleryLabel: string;
  previews: { image: string; title: string; alt: string }[];
  tagline: string;
  footerLabel: string;
  terms: string;
  privacy: string;
  contact: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    metaTitle: "SRVN — Find your next great meal",
    metaDescription: "Explore nearby restaurants, discover dishes, and share what’s worth trying. Coming soon.",
    homeLabel: "SRVN home",
    heading: <>Find your next <em>great meal.</em></>,
    status: "Coming soon",
    description: "Explore nearby restaurants, discover dishes, and share what’s worth trying.",
    galleryLabel: "Explore SRVN",
    previews: [
      { image: "mood", title: "AI Discovery", alt: "SRVN search with cuisine, vibe, occasion, and price options" },
      { image: "nearby", title: "Explore nearby", alt: "Nearby restaurants in Toronto with save controls" },
      { image: "dishes", title: "Discover the dishes", alt: "Restaurant details with top dishes, photos, and reviews" },
      { image: "feed", title: "Share your finds", alt: "SRVN food feed showing a lasagna review" },
    ],
    tagline: "Good food starts with you.",
    footerLabel: "Footer",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    contact: "Contact",
  },
  fr: {
    metaTitle: "SRVN — Trouvez votre prochain coup de cœur",
    metaDescription: "Explorez les restaurants près de vous, découvrez des plats et partagez ce qui vaut le détour. Bientôt disponible.",
    homeLabel: "Accueil de SRVN",
    heading: <>Trouvez votre prochain <em>coup de cœur.</em></>,
    status: "Bientôt disponible",
    description: "Explorez les restaurants près de vous, découvrez des plats et partagez ce qui vaut le détour.",
    galleryLabel: "Découvrir SRVN",
    // The screenshots are still in English. Swap in French ones once the app has French screens.
    previews: [
      { image: "mood", title: "Découverte par IA", alt: "Recherche SRVN avec des options de cuisine, d’ambiance, d’occasion et de prix" },
      { image: "nearby", title: "Explorez les environs", alt: "Restaurants à proximité à Toronto, avec un bouton pour les enregistrer" },
      { image: "dishes", title: "Découvrez les plats", alt: "Fiche d’un restaurant avec ses meilleurs plats, des photos et des avis" },
      { image: "feed", title: "Partagez vos trouvailles", alt: "Fil SRVN montrant un avis sur une lasagne" },
    ],
    tagline: "La bonne bouffe commence par vous.",
    footerLabel: "Pied de page",
    terms: "Conditions d’utilisation",
    privacy: "Politique de confidentialité",
    contact: "Nous joindre",
  },
};
