import type { Metadata } from "next"
import { openGraphFor } from "@/lib/site"
import { CategoryIntro, CrossLinks } from "@/components/category-intro"
import { ProductGrid } from "@/components/product-grid"
import { securityProducts } from "@/lib/catalog"

const description =
  "Seguros para brazo y computadora vehicular, tuercas cónicas y pernos de seguridad para fijar pantallas y equipos en tu vehículo. Venta en Guayaquil, Samborondón y Durán con cotización por WhatsApp."

export const metadata: Metadata = {
  title: "Seguros antirrobo para computadora y pantalla del vehículo",
  description,
  alternates: { canonical: "/seguridad-vehicular" },
  openGraph: openGraphFor("/seguridad-vehicular", "Seguridad vehicular en Guayaquil | NanoWindowsFilm", description),
}

export default function SeguridadPage() {
  return (
    <>
      <CategoryIntro
        path="/seguridad-vehicular"
        crumb="Seguridad vehicular"
        title="Seguros y pernos antirrobo para equipos del vehículo"
        quoteMessage="¡Hola! Quiero cotizar productos de seguridad vehicular."
        image={{ src: "/images/seguro-computador.jpg", alt: "Tuercas de seguridad antirrobo para computadora vehicular" }}
      >
        <p>
          Fija la computadora, la pantalla y los brazos de pluma de tu vehículo con seguros antirrobo, tuercas cónicas y pernos de
          seguridad de acero.
        </p>
      </CategoryIntro>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="sr-only">Productos de seguridad vehicular</h2>
        <ProductGrid products={securityProducts} columns={4} />
      </section>

      <CrossLinks current="/seguridad-vehicular" />
    </>
  )
}
