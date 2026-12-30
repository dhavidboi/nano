import type { Metadata, Viewport } from "next"
import { Archivo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MobileQuoteBar } from "@/components/mobile-quote-bar"
import { JsonLd } from "@/components/json-ld"
import { OG_IMAGE, SITE } from "@/lib/site"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
})

const description =
  "Venta de láminas de control solar Series AK y BK, espátulas y accesorios de instalación y seguridad vehicular en Guayaquil. Entrega en Guayaquil, Samborondón y Durán. Cotiza por WhatsApp."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Láminas de seguridad y polarizado para autos en Guayaquil | NanoWindowsFilm",
    template: "%s | NanoWindowsFilm Guayaquil",
  },
  description,
  applicationName: SITE.name,
  keywords: [
    "láminas de sol Guayaquil",
    "polarizado de autos Guayaquil",
    "láminas de seguridad Samborondón",
    "láminas de control solar Durán",
    "control solar vehículos Ecuador",
    "Series AK",
    "Series BK",
    "espátulas para polarizado Guayaquil",
    "herramientas de polarizado Ecuador",
    "cinta antideslizante estribo Guayaquil",
    "protector filo de puerta auto",
    "seguros para computadora vehicular Guayaquil",
    "pernos de seguridad pantalla auto",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: SITE.url,
    siteName: SITE.name,
    title: "NanoWindowsFilm | Láminas, accesorios y seguridad vehicular en Guayaquil",
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "NanoWindowsFilm | Láminas y accesorios automotrices en Guayaquil",
    description,
    images: [OG_IMAGE.url],
  },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
  formatDetection: { telephone: false },
  category: "automotive",
}

export const viewport: Viewport = {
  themeColor: "#0b1222",
  colorScheme: "dark",
}

const organization = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  "@id": `${SITE.url}/#negocio`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  image: `${SITE.url}/images/finished-car.jpg`,
  description,
  telephone: "+593998975183",
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Guayaquil", addressRegion: "Guayas", addressCountry: "EC" },
  areaServed: SITE.areas.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+593998975183",
    contactType: "sales",
    areaServed: "EC",
    availableLanguage: "Spanish",
  },
}

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#sitio`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: "es-EC",
  publisher: { "@id": `${SITE.url}/#negocio` },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-EC" className={archivo.variable}>
      <body className="font-sans antialiased">
        <JsonLd data={[organization, website]} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        <MobileQuoteBar />
        <Analytics />
      </body>
    </html>
  )
}
