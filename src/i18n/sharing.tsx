import type { ReactNode } from "react";
import type { ShareKind } from "@/lib/sharing";
import type { Locale } from "./locales";

export type OpenAppCopy = { installed: string; open: string; help: string };

type SharingCopy = {
  metaTitle: string;
  metaDescription: string;
  previewTitles: Record<ShareKind, string>;
  navLabel: string;
  homeLabel: string;
  help: string;
  privacy: string;
  terms: string;
  eyebrow: string;
  headings: Record<ShareKind, ReactNode>;
  intro: string;
  openApp: OpenAppCopy;
  browserHelp: string;
  getApp: string;
  comingSoon: string;
  comingSoonText: string;
  downloadIos: string;
  downloadAndroid: string;
  iosSoon: string;
  androidSoon: string;
  keepMessage: string;
  returnInstruction: string;
  returnInstructionUnreleased: string;
  steps: string[];
  invalidHeading: string;
  invalidText: string;
  goHome: string;
};

export const sharingCopy: Record<Locale, SharingCopy> = {
  en: {
    metaTitle: "Someone shared something with you — SRVN",
    metaDescription: "Open SRVN and sign in or create an account to view what was shared. After installing, return to the original message and tap the same link again.",
    previewTitles: {
      profile: "View this profile on SRVN",
      review: "Read this review on SRVN",
      restaurant: "Explore this restaurant on SRVN",
      dish: "Check out this dish on SRVN",
    },
    navLabel: "Main navigation",
    homeLabel: "SRVN home",
    help: "Need help?",
    privacy: "Privacy",
    terms: "Terms",
    eyebrow: "Shared on SRVN",
    headings: {
      profile: <>Someone shared <em>a profile</em> with you on SRVN.</>,
      review: <>Someone shared <em>a review</em> with you on SRVN.</>,
      restaurant: <>Someone shared <em>a restaurant</em> with you on SRVN.</>,
      dish: <>Someone shared <em>a dish</em> with you on SRVN.</>,
    },
    intro: "To view it, open SRVN and sign in or create an account.",
    openApp: {
      installed: "Already installed?",
      open: "Open SRVN",
      help: "If SRVN didn't open, use your device's browser to open this link. If you need to install the app, return to the original message afterward and tap the same link again.",
    },
    browserHelp: "Opening this inside a messaging app? Use its menu to open the link in your device's browser.",
    getApp: "Get SRVN",
    comingSoon: "SRVN is coming soon",
    comingSoonText: "Download links will appear here when the app is available.",
    downloadIos: "Download for iPhone",
    downloadAndroid: "Download for Android",
    iosSoon: "The iPhone download link is coming soon.",
    androidSoon: "The Android download link is coming soon.",
    keepMessage: "Keep the original message.",
    returnInstruction: "Install SRVN, then return to the original message and tap this link again.",
    returnInstructionUnreleased: "Install SRVN when it's available, then return to the original message and tap this link again.",
    steps: [
      "Install SRVN on your phone.",
      "Return to the message where this link was shared.",
      "Tap the same link, then sign in or create an account.",
    ],
    invalidHeading: "That link isn't valid.",
    invalidText: "Check the link in the original message, or ask the sender for a new one.",
    goHome: "Go to SRVN home",
  },
  fr: {
    metaTitle: "Quelqu’un a partagé quelque chose avec vous — SRVN",
    metaDescription: "Ouvrez SRVN et connectez-vous ou créez un compte pour voir ce qui a été partagé. Après l’installation, retournez au message d’origine et touchez de nouveau le même lien.",
    previewTitles: {
      profile: "Voyez ce profil sur SRVN",
      review: "Lisez cet avis sur SRVN",
      restaurant: "Explorez ce restaurant sur SRVN",
      dish: "Découvrez ce plat sur SRVN",
    },
    navLabel: "Navigation principale",
    homeLabel: "Accueil de SRVN",
    help: "Besoin d’aide?",
    privacy: "Confidentialité",
    terms: "Conditions",
    eyebrow: "Partagé sur SRVN",
    headings: {
      profile: <>Quelqu’un a partagé <em>un profil</em> avec vous sur SRVN.</>,
      review: <>Quelqu’un a partagé <em>un avis</em> avec vous sur SRVN.</>,
      restaurant: <>Quelqu’un a partagé <em>un restaurant</em> avec vous sur SRVN.</>,
      dish: <>Quelqu’un a partagé <em>un plat</em> avec vous sur SRVN.</>,
    },
    intro: "Pour le voir, ouvrez SRVN et connectez-vous ou créez un compte.",
    openApp: {
      installed: "Déjà installée?",
      open: "Ouvrir SRVN",
      help: "Si SRVN ne s’est pas ouverte, ouvrez ce lien dans le navigateur de votre appareil. Si vous devez installer l’application, retournez ensuite au message d’origine et touchez de nouveau le même lien.",
    },
    browserHelp: "Vous avez ouvert ce lien dans une application de messagerie? Utilisez son menu pour l’ouvrir dans le navigateur de votre appareil.",
    getApp: "Obtenir SRVN",
    comingSoon: "SRVN arrive bientôt",
    comingSoonText: "Les liens de téléchargement apparaîtront ici lorsque l’application sera disponible.",
    downloadIos: "Télécharger pour iPhone",
    downloadAndroid: "Télécharger pour Android",
    iosSoon: "Le lien de téléchargement pour iPhone arrive bientôt.",
    androidSoon: "Le lien de téléchargement pour Android arrive bientôt.",
    keepMessage: "Conservez le message d’origine.",
    returnInstruction: "Installez SRVN, puis retournez au message d’origine et touchez de nouveau ce lien.",
    returnInstructionUnreleased: "Installez SRVN lorsqu’elle sera disponible, puis retournez au message d’origine et touchez de nouveau ce lien.",
    steps: [
      "Installez SRVN sur votre téléphone.",
      "Retournez au message où ce lien a été partagé.",
      "Touchez le même lien, puis connectez-vous ou créez un compte.",
    ],
    invalidHeading: "Ce lien n’est pas valide.",
    invalidText: "Vérifiez le lien dans le message d’origine ou demandez-en un nouveau à l’expéditeur.",
    goHome: "Aller à l’accueil de SRVN",
  },
};
