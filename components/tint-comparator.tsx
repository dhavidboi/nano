"use client"

import { useState } from "react"
import Image from "next/image"
import { films } from "@/lib/catalog"
import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { cn } from "@/lib/utils"

/** Opacidad aproximada de la sombra según la luz visible que deja pasar la lámina. */
function shade(vlt: number) {
  return 1 - Math.pow(vlt / 100, 0.42)
}

export function TintComparator({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const [code, setCode] = useState("AK20")
  const film = films.find((f) => f.code === code) ?? films[1]
  const Heading = headingLevel

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <figure className="relative overflow-hidden rounded-md border border-border">
        <div className="relative aspect-[4/3] sm:aspect-[16/11]">
          <Image
            src="/images/finished-car.jpg"
            alt="SUV gris con láminas de control solar en las ventanas laterales"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 bg-[#060a12] transition-opacity duration-300 ease-[var(--ease-out)]"
            style={{ opacity: shade(film.vlt) }}
          />
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-foreground/80" />
          <span className="absolute left-3 top-3 rounded bg-background/85 px-2.5 py-1 text-xs font-semibold text-foreground">
            Sin lámina
          </span>
          <span className="absolute right-3 top-3 rounded bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            Con {film.code} · {film.visibleLight} de luz
          </span>
        </div>
        <figcaption className="border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          Simulación aproximada de cuánta luz deja pasar cada lámina. El tono real varía según el vidrio y la luz.
        </figcaption>
      </figure>

      <div>
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">Elige una lámina</legend>
          {(["AK", "BK"] as const).map((series) => (
            <div key={series} className="mt-4">
              <p className="text-sm text-muted-foreground">
                Serie {series}
                {series === "BK" ? " · alta definición, antirrayas 3H" : " · protección UV de 99 a 100 %"}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {films
                  .filter((f) => f.series === series)
                  .map((f) => (
                    <button
                      key={f.code}
                      type="button"
                      onClick={() => setCode(f.code)}
                      aria-pressed={f.code === code}
                      className={cn(
                        "press flex flex-col items-start rounded-md border px-3 py-2.5 text-left",
                        f.code === code
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-brand-ink/60",
                      )}
                    >
                      <span className="text-base font-bold">{f.code}</span>
                      <span className={cn("text-xs", f.code === code ? "text-primary-foreground/85" : "text-muted-foreground")}>
                        {f.visibleLight} luz
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </fieldset>

        <div className="mt-8 border-t border-border pt-6" aria-live="polite">
          <Heading className="text-2xl font-bold text-foreground">
            {film.code} · {film.summary}
          </Heading>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
            {[
              ["Luz visible", film.visibleLight],
              ["Rechazo UV", film.uvRejection],
              ["Rechazo infrarrojo", film.irRejection],
              ["Energía solar rechazada (TSER)", film.tser],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-3xl font-bold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={whatsappLink(`¡Hola! Quiero cotizar la lámina ${film.code} (${film.visibleLight} de luz visible).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-7 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <WhatsAppIcon />
            Cotizar {film.code} por WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
