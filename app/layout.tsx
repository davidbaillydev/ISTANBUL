import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/anton";
import "@fontsource-variable/plus-jakarta-sans";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/lib/site";

const title = "Istanbul Kebab - Spécialités de french tacos, kebabs, plats indiens à L'Isle-Jourdain";
const description =
  "Découvrez Istanbul Kebab, un restaurant fast food situé au 51 avenue Charles de Gaulle à L'Isle-Jourdain. Nous sommes spécialisés dans les french tacos, les kebabs, les plats indiens, le poulet frit, les burgers et les paninis.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: site.name, locale: "fr_FR", type: "website", images: ["/img/kebab.webp"] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  url: site.url,
  telephone: "+33562644170",
  address: {
    "@type": "PostalAddress",
    streetAddress: "51 Av. Charles de Gaulle",
    postalCode: "32600",
    addressLocality: "L'Isle-Jourdain",
    addressCountry: "FR",
  },
  openingHours: "Mo-Su 11:00-23:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        {children}
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {/* Platform ordering widget: floating button, in-page checkout and cart badge. */}
        <Script
          src="https://restaurant.lcdigitale.fr/embed.js"
          data-restaurant="istanbul"
          data-label="Commander en ligne"
          data-color="#ff9106"
          data-position="right"
          data-mode="floating"
        />
      </body>
    </html>
  );
}
