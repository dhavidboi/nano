import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/laminas`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/accesorios`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/seguridad-vehicular`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ]
}
