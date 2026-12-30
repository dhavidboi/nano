import Image from "next/image"
import type { Product } from "@/lib/catalog"
import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function ProductGrid({
  products,
  headingLevel = "h3",
  columns = 3,
}: {
  products: Product[]
  headingLevel?: "h2" | "h3"
  columns?: 3 | 4
}) {
  const Heading = headingLevel
  return (
    <ul className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {products.map((p) => (
        <li key={p.slug} id={p.slug} className="group flex flex-col">
          <div className="relative aspect-square overflow-hidden rounded-md bg-plate">
            <span className="lift absolute inset-0">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className={`object-cover ${p.crop ?? ""}`}
              />
            </span>
          </div>
          <Heading className="mt-5 text-xl font-bold leading-snug text-foreground">{p.name}</Heading>
          <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{p.description}</p>
          <a
            href={whatsappLink(`¡Hola! Quiero cotizar: ${p.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-4 inline-flex items-center gap-2 self-start font-semibold text-brand-ink"
          >
            <WhatsAppIcon className="size-4" />
            <span className="link">Cotizar este producto</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
