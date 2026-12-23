import type { Locale } from "./locales";

export const FIELD_NAMES = ["firstName", "lastName", "username", "email", "subject", "message"] as const;
export type FieldName = (typeof FIELD_NAMES)[number];

/** Sent to the support team as is, so these stay in English. Only the labels are translated. */
export const SUBJECTS = [
  "General question",
  "Bug report",
  "Feedback or suggestion",
  "Account or sign-in help",
  "Restaurant information",
  "Other",
] as const;

type SupportFormCopy = {
  formLabel: string;
  note: string;
  optional: string;
  labels: Record<FieldName, string>;
  required: Record<Exclude<FieldName, "username">, string>;
  subjects: Record<(typeof SUBJECTS)[number], string>;
  messagePlaceholder: string;
  send: string;
  sending: string;
  successTitle: string;
  successText: string;
  checkFields: string;
  checkDetails: string;
  /** Whole sentences including the retry advice; `minutes` is null when the wait is unknown. */
  tooMany: (minutes: number | null) => string;
  unavailable: (minutes: number | null) => string;
  failed: string;
  unconfirmed: string;
};

function retryEn(minutes: number | null) {
  if (minutes === null) return "Please try again later.";
  return `Please try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
}

function retryFr(minutes: number | null) {
  if (minutes === null) return "Veuillez réessayer plus tard.";
  return `Veuillez réessayer dans ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
}

export const supportFormCopy: Record<Locale, SupportFormCopy> = {
  en: {
    formLabel: "Contact support",
    note: "All fields are required except username.",
    optional: "(optional)",
    labels: {
      firstName: "First name",
      lastName: "Last name",
      username: "Username",
      email: "Email address",
      subject: "Subject",
      message: "Message",
    },
    required: {
      firstName: "Enter your first name.",
      lastName: "Enter your last name.",
      email: "Enter your email address.",
      subject: "Choose a subject.",
      message: "Enter your message.",
    },
    subjects: {
      "General question": "General question",
      "Bug report": "Bug report",
      "Feedback or suggestion": "Feedback or suggestion",
      "Account or sign-in help": "Account or sign-in help",
      "Restaurant information": "Restaurant information",
      Other: "Other",
    },
    messagePlaceholder: "Describe your question, the issue you ran into, or your feedback.",
    send: "Send message",
    sending: "Sending…",
    successTitle: "Thanks for reaching out.",
    successText: "Your message has been accepted. Our support team will reply to the email address you provided.",
    checkFields: "Please check the highlighted fields.",
    checkDetails: "Please check your details and try again.",
    tooMany: (minutes) => `Too many messages have been sent. ${retryEn(minutes)}`,
    unavailable: (minutes) => `Support is temporarily unavailable. ${retryEn(minutes)}`,
    failed: "We couldn’t send your message. Please try again later or email support@srvnapp.com.",
    unconfirmed: "We couldn’t confirm your message was sent. Check your connection and try again, or email support@srvnapp.com.",
  },
  fr: {
    formLabel: "Communiquer avec le soutien",
    note: "Tous les champs sont obligatoires, sauf le nom d’utilisateur.",
    optional: "(facultatif)",
    labels: {
      firstName: "Prénom",
      lastName: "Nom de famille",
      username: "Nom d’utilisateur",
      email: "Adresse courriel",
      subject: "Sujet",
      message: "Message",
    },
    required: {
      firstName: "Entrez votre prénom.",
      lastName: "Entrez votre nom de famille.",
      email: "Entrez votre adresse courriel.",
      subject: "Choisissez un sujet.",
      message: "Entrez votre message.",
    },
    subjects: {
      "General question": "Question générale",
      "Bug report": "Signaler un problème technique",
      "Feedback or suggestion": "Commentaire ou suggestion",
      "Account or sign-in help": "Aide avec le compte ou la connexion",
      "Restaurant information": "Renseignements sur un restaurant",
      Other: "Autre",
    },
    messagePlaceholder: "Décrivez votre question, le problème rencontré ou vos commentaires.",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    successTitle: "Merci de nous avoir écrit.",
    successText: "Votre message a été reçu. Notre équipe de soutien vous répondra à l’adresse courriel fournie.",
    checkFields: "Veuillez vérifier les champs en surbrillance.",
    checkDetails: "Veuillez vérifier vos renseignements et réessayer.",
    tooMany: (minutes) => `Trop de messages ont été envoyés. ${retryFr(minutes)}`,
    unavailable: (minutes) => `Le soutien est temporairement indisponible. ${retryFr(minutes)}`,
    failed: "Nous n’avons pas pu envoyer votre message. Veuillez réessayer plus tard ou écrire à support@srvnapp.com.",
    unconfirmed: "Nous n’avons pas pu confirmer l’envoi de votre message. Vérifiez votre connexion et réessayez, ou écrivez à support@srvnapp.com.",
  },
};
