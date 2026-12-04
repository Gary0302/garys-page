import type { Metadata } from "next"
import { apps } from "@/lib/apps"
import { AppsPageContent } from "./apps-page-content"

const title = "Apps | Gary Yang"
const description =
  "Small, native macOS apps by Gary Yang: LiteScribe transcribes lectures and voice notes on-device with Whisper, and LiteWallpaper is a lightweight live wallpaper. Free and open source."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/apps",
    type: "website",
    images: [
      {
        url: "/apps/og.jpg",
        width: 1200,
        height: 630,
        alt: "Apps by Gary Yang: LiteScribe and LiteWallpaper for macOS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/apps/og.jpg"],
  },
}

const SITE = "https://www.garyyang.in"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Apps by Gary Yang",
  itemListElement: apps.map((app, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: app.name,
      description: app.description.en,
      url: app.website,
      image: `${SITE}${app.icon}`,
      applicationCategory: app.schema.category,
      operatingSystem: app.schema.operatingSystem,
      ...(app.download ? { downloadUrl: app.download } : {}),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Person", name: "Gary Yang", url: SITE },
    },
  })),
}

export default function AppsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <AppsPageContent />
    </>
  )
}
