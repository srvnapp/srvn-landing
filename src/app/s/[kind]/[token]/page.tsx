import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { parseShareDestination } from "@/lib/sharing";
import { getSharingConfig } from "@/lib/sharing-config";
import { LOCALE_INFO } from "@/i18n/locales";
import { sharingCopy } from "@/i18n/sharing";
import SharePage from "../../SharePage";
import { getShareLocale } from "../../locale";

type Props = {
  params: Promise<{ kind: string; token: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { kind, token } = await params;
  const destination = parseShareDestination(kind, token);
  if (!destination) notFound();

  // Keep previews generic, including for unknown or expired tokens. Never resolve content here.
  const locale = await getShareLocale((await searchParams).lang);
  const { previewTitles, metaDescription: description } = sharingCopy[locale];
  const title = previewTitles[destination.kind];
  const inherited = await parent;
  return {
    title,
    description,
    openGraph: { ...inherited.openGraph, title, description, locale: LOCALE_INFO[locale].openGraph },
    twitter: { ...inherited.twitter, title, description },
  };
}

export default async function SharedLinkPage({ params, searchParams }: Props) {
  const { kind, token } = await params;
  const destination = parseShareDestination(kind, token);
  if (!destination) notFound();
  const locale = await getShareLocale((await searchParams).lang);
  return <SharePage destination={destination} config={getSharingConfig()} locale={locale} />;
}
