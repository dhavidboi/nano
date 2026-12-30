import Link from "next/link"
import { NAV, SITE, whatsappLink } from "@/lib/site"
import { Wordmark } from "@/components/wordmark"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card pb-28 pt-16 sm:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Link href="/" className="text-2xl" aria-label="NanoWindowsFilm, inicio">
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Láminas de control solar, accesorios de instalación y seguridad vehicular en Guayaquil. Entregamos en{" "}
            {SITE.areas.join(", ").replace(/, ([^,]*)$/, " y $1")}.
          </p>
        </div>

        <nav aria-label="Catálogo">
          <h2 className="text-sm font-semibold text-foreground">Catálogo</h2>
          <ul className="mt-4 space-y-3">
            {NAV.slice(0, 3).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#preguntas" className="link text-muted-foreground hover:text-foreground">
                Preguntas frecuentes
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Contacto</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link hover:text-foreground">
                WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="link hover:text-foreground">
                Llamar al {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="link hover:text-foreground">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-2 border-t border-border px-5 pt-6 text-sm text-muted-foreground md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} NanoWindowsFilm. Guayaquil, Ecuador.</p>
        <p>Venta de láminas de seguridad y accesorios automotrices.</p>
      </div>
    </footer>
  )
}
