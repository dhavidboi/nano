import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { JsonLd } from "@/components/json-ld"

export function CategoryIntro({
  path,
  crumb,
  title,
  children,
  quoteMessage,
  image,
}: {
  path: string
  crumb: string
  title: string
  children: React.ReactNode
  quoteMessage: string
  image: { src: string; alt: string; crop?: string }
}) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-36 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
        <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link hover:text-foreground">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="display mt-6 max-w-4xl text-[2.6rem] text-foreground sm:text-6xl">{title}</h1>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
        <a
          href={whatsappLink(quoteMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-9 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <WhatsAppIcon />
          Cotizar por WhatsApp
        </a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-plate">
          <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className={`object-cover ${image.crop ?? ""}`} />
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
            { "@type": "ListItem", position: 2, name: crumb, item: `${SITE.url}${path}` },
          ],
        }}
      />
    </section>
  )
}

export function CrossLinks({ current }: { current: string }) {
  const links = [
    { href: "/laminas", label: "Láminas de control solar AK y BK" },
    { href: "/accesorios", label: "Accesorios de instalación" },
    { href: "/seguridad-vehicular", label: "Seguridad vehicular" },
  ].filter((l) => l.href !== current)
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8">
        <h2 className="text-2xl font-bold text-foreground">También en NanoWindowsFilm</h2>
        <ul className="flex flex-col gap-3 sm:flex-row sm:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group inline-flex items-center gap-2 font-semibold text-brand-ink">
                <span className="link">{l.label}</span>
                <ArrowRight className="nudge size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
