import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { installationProducts, securityProducts } from "@/lib/catalog"
import { SITE, whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { TintComparator } from "@/components/tint-comparator"
import { Faq, type QA } from "@/components/faq"
import { QuoteForm } from "@/components/quote-form"

const categories = [
  { href: "/laminas", title: "Láminas AK y BK", text: "Control solar del 5 al 35 % de luz", image: "/images/finished-car.jpg", alt: "Ventana lateral con lámina de control solar", crop: "origin-[72%_48%] scale-[2.6]" },
  { href: "/accesorios", title: "Accesorios de instalación", text: "Espátulas, escurridores y cintas nano", image: "/images/espatula-moldeado.jpg", alt: "Espátula de moldeado sobre una lámina" },
  { href: "/seguridad-vehicular", title: "Seguridad vehicular", text: "Seguros, tuercas y pernos antirrobo", image: "/images/tuerca.jpg", alt: "Tuercas cónicas de seguridad" },
]

const faq: QA[] = [
  {
    q: "¿Ustedes instalan las láminas?",
    a: "No. NanoWindowsFilm vende láminas, herramientas de instalación y accesorios de seguridad vehicular. Si ya tienes un instalador o un taller de confianza, te despachamos la lámina y todo lo que necesita para colocarla.",
  },
  {
    q: "¿Qué diferencia hay entre la Serie AK y la Serie BK?",
    a: "La Serie AK bloquea entre el 99 y el 100 % de los rayos UV y rechaza hasta el 85,6 % de la energía solar. La Serie BK es de alta definición y trae una capa antirrayas de dureza 3H. Ambas vienen en tonos de 5 %, alrededor de 20 % y alrededor de 35 % de luz visible.",
  },
  {
    q: "¿Qué tono de lámina me conviene?",
    a: "El 5 % da la máxima privacidad y el mayor rechazo de calor; el tono intermedio (15 a 17 %) equilibra privacidad y visibilidad; el de 30 a 34 % deja ver mejor, sobre todo de noche. Antes de elegir, revisa la normativa de tránsito vigente para los vidrios de tu vehículo.",
  },
  {
    q: "¿Hacen entregas?",
    a: "Sí. Entregamos en Guayaquil, Samborondón y Durán. Escríbenos por WhatsApp con tu sector y coordinamos la entrega.",
  },
  {
    q: "¿Venden a talleres e instaladores?",
    a: "Sí. Atendemos tanto a dueños de vehículos como a talleres e instaladores que necesitan lámina, espátulas y accesorios para su trabajo. Cuéntanos qué y cuánto necesitas y te cotizamos.",
  },
  {
    q: "¿Cómo pido una cotización?",
    a: `Por WhatsApp al ${SITE.phoneDisplay}, o llenando el formulario de esta página, que te abre WhatsApp con el mensaje listo. Atendemos de lunes a sábado, de 8:00 a 18:00.`,
  },
]

const highlights = [...installationProducts.slice(0, 3), securityProducts[1]]

export default function Home() {
  return (
    <>
      {/* ── Portada ─────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <Image
          src="/images/finished-car.jpg"
          alt="SUV gris con láminas de control solar oscuras en las ventanas laterales"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[center_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.155_0.028_258/0.82)_0%,oklch(0.155_0.028_258/0.8)_45%,var(--background)_100%)] md:bg-[linear-gradient(90deg,var(--background)_0%,oklch(0.155_0.028_258/0.92)_38%,oklch(0.155_0.028_258/0.2)_75%),linear-gradient(0deg,var(--background)_0%,transparent_30%)]"
        />

        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-10 pt-28 md:px-8 md:pt-32">
          <div className="max-w-2xl">
            <h1 className="display text-[2.6rem] text-foreground sm:text-6xl lg:text-7xl">
              Láminas de control solar y accesorios para autos en Guayaquil
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Láminas Series AK y BK, las espátulas para instalarlas y la seguridad para los equipos de tu vehículo, en un
              solo proveedor. Para tu auto o para tu taller, con entrega en Guayaquil, Samborondón y Durán.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                id="cta-principal"
                className="hidden h-13 items-center justify-center gap-2.5 press rounded-md bg-primary px-6 sm:inline-flex text-base font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <WhatsAppIcon />
                Cotizar por WhatsApp
              </a>
              <Link
                href="#tonos"
                className="inline-flex h-13 items-center justify-center gap-2 press rounded-md border border-foreground/30 px-6 text-base font-semibold text-foreground hover:border-foreground/60 hover:bg-foreground/10"
              >
                Comparar tonos de lámina
              </Link>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Protección UV hasta 100 % · Hasta 85 % de energía solar rechazada · Más de 20 productos
            </p>
          </div>
        </div>

        <nav aria-label="Categorías" className="mx-auto w-full max-w-7xl px-5 pb-8 md:px-8">
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
            {categories.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group flex h-full items-center gap-4 bg-background/90 p-3 pr-5 backdrop-blur transition-[background-color] duration-150 hover:bg-card">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded bg-plate">
                    <span className="lift absolute inset-0">
                      <Image src={c.image} alt="" fill sizes="64px" className={`object-cover ${"crop" in c ? c.crop : ""}`} />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-foreground"><span className="link">{c.title}</span></span>
                    <span className="block text-sm text-muted-foreground">{c.text}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-brand-ink nudge" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* ── Comparador de tonos ─────────────────────────────────── */}
      <section id="tonos" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mb-12 max-w-2xl">
          <h2 className="display text-4xl text-foreground md:text-5xl">Mira cuánta luz deja pasar cada lámina</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Elige un código de la Serie AK o BK y compara con el vidrio sin lámina. Los datos son los de la ficha técnica de
            cada lámina.
          </p>
        </div>
        <TintComparator />
        <p className="mt-10">
          <Link href="/laminas" className="group inline-flex items-center gap-2 font-semibold text-brand-ink">
            <span className="link">Ver la ficha técnica completa de las láminas</span>
            <ArrowRight className="nudge size-4" aria-hidden="true" />
          </Link>
        </p>
      </section>

      {/* ── Dos clientes ─────────────────────────────────────────── */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="display text-4xl text-foreground md:text-5xl">Desde la lámina hasta el perno, sin ir a varios proveedores</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              No hacemos instalaciones: vendemos todo lo necesario para que tú o tu instalador hagan el trabajo bien.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-foreground">Si es para tu vehículo</h3>
              <ul className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                <li>Lámina para bajar el calor dentro del auto en el clima de la Costa.</li>
                <li>Cintas para que el estribo no resbale y protector transparente para el filo de las puertas.</li>
                <li>Seguros y pernos para la computadora o la pantalla del vehículo.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Si es para tu taller</h3>
              <ul className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                <li>Láminas AK y BK en varios tonos, con su ficha técnica.</li>
                <li>Espátulas de moldeado, escurridoras y limpiadoras para cada etapa del trabajo.</li>
                <li>Un solo pedido por WhatsApp y entrega en Guayaquil, Samborondón y Durán.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Productos destacados ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display max-w-xl text-4xl text-foreground md:text-5xl">Herramientas y accesorios</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/accesorios" className="group inline-flex items-center gap-2 font-semibold text-brand-ink">
              <span className="link">Todos los accesorios</span> <ArrowRight className="nudge size-4" aria-hidden="true" />
            </Link>
            <Link href="/seguridad-vehicular" className="group inline-flex items-center gap-2 font-semibold text-brand-ink">
              <span className="link">Seguridad vehicular</span> <ArrowRight className="nudge size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((p) => (
            <li key={p.slug}>
              <Link href={`${p.group === "Seguridad" ? "/seguridad-vehicular" : "/accesorios"}#${p.slug}`} className="group block">
                <span className="relative block aspect-square overflow-hidden rounded-md bg-plate">
                  <span className="lift absolute inset-0">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                      className={`object-cover ${p.crop ?? ""}`}
                    />
                  </span>
                </span>
                <span className="mt-4 block text-lg font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-brand-ink">{p.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{p.group}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Cómo pedir ───────────────────────────────────────────── */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <h2 className="display text-4xl text-foreground md:text-5xl">Cómo pedir</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ["Escríbenos", "Cuéntanos por WhatsApp qué lámina, tono o accesorio necesitas, y para qué vehículo."],
              ["Te cotizamos", "Te respondemos con precio y disponibilidad de cada producto."],
              ["Te lo entregamos", "Coordinamos la entrega en Guayaquil, Samborondón o Durán."],
            ].map(([title, text], i) => (
              <li key={title} className="border-t border-border pt-5">
                <h3 className="flex items-baseline gap-3 text-2xl font-bold text-foreground">
                  <span className="display text-4xl text-muted-foreground">{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Preguntas frecuentes ─────────────────────────────────── */}
      <section id="preguntas" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="display text-4xl text-foreground md:text-5xl">Preguntas frecuentes</h2>
        <Faq items={faq} />
      </section>

      {/* ── Cotización ───────────────────────────────────────────── */}
      <section id="contacto" className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="display text-4xl text-foreground md:text-5xl">Pide tu cotización</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              Llena el formulario y se abre WhatsApp con tu pedido escrito, o contáctanos directamente.
            </p>
            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-sm text-muted-foreground">WhatsApp y teléfono</dt>
                <dd className="mt-1 text-xl font-semibold">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link text-foreground hover:text-brand-ink">
                    {SITE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Correo</dt>
                <dd className="mt-1 text-xl font-semibold">
                  <a href={`mailto:${SITE.email}`} className="link text-foreground hover:text-brand-ink">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Horario</dt>
                <dd className="mt-1 text-xl font-semibold text-foreground">{SITE.hours}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Entregas</dt>
                <dd className="mt-1 text-xl font-semibold text-foreground">Guayaquil, Samborondón y Durán</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-md border border-border bg-background p-6 md:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  )
}
