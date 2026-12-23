import type { Metadata } from "next";
import { sharingCopy } from "@/i18n/sharing";
import { getSharingConfig } from "@/lib/sharing-config";
import { getShareLocale } from "./locale";

export const dynamic = "force-dynamic";

/** Every preview is generic: no token resolution or content is needed on the website. */
export async function generateMetadata(): Promise<Metadata> {
  const { origin } = getSharingConfig();
  const { metaTitle: title, metaDescription: description } = sharingCopy[await getShareLocale()];
  return {
    metadataBase: new URL(origin),
    title,
    description,
    referrer: "no-referrer",
    robots: { index: false, follow: false, nocache: true },
    openGraph: { title, description, type: "website", siteName: "SRVN" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/s/opengraph-image", alt: "SRVN logo and wordmark" }],
    },
  };
}

export default function SharingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
