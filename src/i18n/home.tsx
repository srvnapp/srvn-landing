import type { ReactNode } from "react";
import type { Locale } from "./locales";

type Feature = {
  label: string;
  heading: ReactNode;
  description: string;
  preview: string;
};

type HomeCopy = {
  metaTitle: string;
  homeLabel: string;
  heading: ReactNode;
  intro: string;
  heroPreview: string;
  explore: string;
  friends: Feature;
  track: Feature;
  discovery: Feature & {
    prompt: string;
    facts: string;
    rating: string;
    pause: string;
    resume: string;
    replay: string;
  };
  tagline: ReactNode;
  apple: string;
  google: string;
  footerLabel: string;
  terms: string;
  privacy: string;
  contact: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    metaTitle: "SRVN — Your restaurant journey, in one place.",
    homeLabel: "SRVN home",
    heading: (
      <>
        Your restaurant
        <br />
        journey, <em>in one place.</em>
      </>
    ),
    intro: "Discover new restaurants, remember great meals and share your experiences with friends.",
    heroPreview: "A strawberry cheesecake review alongside Zestora Kitchen’s restaurant page and top dishes.",
    explore: "Explore SRVN",
    friends: {
      label: "Friends & community",
      heading: (
        <>
          Good food is <em>better shared.</em>
        </>
      ),
      description: "See where your friends are eating and share the places you’d go back to.",
      preview: "A shared dish review and a profile showing friends and saved spots.",
    },
    track: {
      label: "Save & remember",
      heading: (
        <>
          Remember <em>every great meal.</em>
        </>
      ),
      description:
        "Save the spots you want to try. After dinner, rate your visit and jot down exactly what you’d order again.",
      preview:
        "Zestora Kitchen in Saved, with a five-star review and a reminder to ask for a corner piece of lasagna.",
    },
    discovery: {
      label: "Discover with SRVN AI",
      heading: (
        <>
          Find somewhere <em>that feels right.</em>
        </>
      ),
      description:
        "Tell SRVN what you’re craving, who’s coming and what you have in mind. See which restaurants fit and why.",
      preview:
        "A waterfront sushi search returns recommendations and shows Miku Toronto on the map with an illustrative rating.",
      prompt: "Find me sushi near the waterfront.",
      facts: "Japanese · 320 m",
      rating: "4.8",
      pause: "Pause search",
      resume: "Resume search",
      replay: "Replay search",
    },
    tagline: (
      <>
        Good food <em>starts with you.</em>
      </>
    ),
    apple: "Download on the App Store",
    google: "Get it on Google Play",
    footerLabel: "Footer",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    contact: "Contact",
  },
  fr: {
    metaTitle: "SRVN — Vos restos, vos souvenirs, au même endroit.",
    homeLabel: "Accueil de SRVN",
    heading: (
      <>
        Vos restos,
        <br />
        vos souvenirs, <em>au même endroit.</em>
      </>
    ),
    intro:
      "Découvrez de nouveaux restos, gardez un souvenir de vos meilleurs repas et partagez vos expériences avec vos amis.",
    heroPreview:
      "Un avis sur le gâteau au fromage aux fraises et la fiche de Zestora Kitchen avec ses plats populaires.",
    explore: "Explorer SRVN",
    friends: {
      label: "Amis et communauté",
      heading: (
        <>
          C’est meilleur <em>à plusieurs.</em>
        </>
      ),
      description:
        "Découvrez où mangent vos amis et partagez les adresses qui vous donnent envie d’y retourner.",
      preview: "Un avis sur un plat et un profil avec des amis et des restos enregistrés.",
    },
    track: {
      label: "Vos bonnes adresses",
      heading: (
        <>
          Gardez vos repas <em>en mémoire.</em>
        </>
      ),
      description:
        "Enregistrez les restos à essayer. Après le repas, notez votre expérience et les plats que vous commanderiez à nouveau.",
      preview:
        "Zestora Kitchen dans les restos enregistrés, avec un avis cinq étoiles et une note sur la lasagne.",
    },
    discovery: {
      label: "Découvrir avec l’IA de SRVN",
      heading: (
        <>
          Trouvez le resto <em>qui vous convient.</em>
        </>
      ),
      description:
        "Dites à SRVN ce qui vous tente, avec qui vous sortez et ce que vous avez en tête. Découvrez les restos qui vous conviennent et pourquoi.",
      preview:
        "Une recherche de sushis au bord du lac affiche des suggestions et situe Miku Toronto sur la carte avec une note fictive.",
      prompt: "Des sushis au bord du lac à Toronto.",
      facts: "Japonais · 320 m",
      rating: "4,8",
      pause: "Mettre en pause",
      resume: "Reprendre la recherche",
      replay: "Revoir la recherche",
    },
    tagline: (
      <>
        La bonne bouffe <em>commence par vous.</em>
      </>
    ),
    apple: "Télécharger dans l’App Store",
    google: "Disponible sur Google Play",
    footerLabel: "Pied de page",
    terms: "Conditions d’utilisation",
    privacy: "Politique de confidentialité",
    contact: "Nous joindre",
  },
};
