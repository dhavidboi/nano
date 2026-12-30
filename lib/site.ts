export const SITE = {
  name: "NanoWindowsFilm",
  url: "https://www.nanowindowsfilm.com",
  phoneDisplay: "+593 99 897 5183",
  phoneHref: "tel:+593998975183",
  whatsappNumber: "593998975183",
  email: "info@nanowindowsfilm.com",
  hours: "Lunes a sábado, 8:00 a 18:00",
  areas: ["Guayaquil", "Samborondón", "Durán"],
} as const

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "NanoWindowsFilm: láminas de control solar, accesorios y seguridad vehicular en Guayaquil",
}

/** Enlace a WhatsApp con un mensaje ya escrito. */
export function whatsappLink(message = "¡Hola! Quiero cotizar productos de NanoWindowsFilm.") {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const NAV = [
  { href: "/laminas", label: "Láminas AK y BK" },
  { href: "/accesorios", label: "Accesorios de instalación" },
  { href: "/seguridad-vehicular", label: "Seguridad vehicular" },
  { href: "/#preguntas", label: "Preguntas" },
] as const

/** Open Graph completo para una página (Next reemplaza, no combina, el objeto openGraph). */
export function openGraphFor(path: string, title: string, description: string) {
  return {
    type: "website" as const,
    locale: "es_EC",
    siteName: SITE.name,
    url: path,
    title,
    description,
    images: [OG_IMAGE],
  }
}
