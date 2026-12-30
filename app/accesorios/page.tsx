import type { Metadata } from "next"
import { openGraphFor } from "@/lib/site"
import { CategoryIntro, CrossLinks } from "@/components/category-intro"
import { ProductGrid } from "@/components/product-grid"
import { installationProducts } from "@/lib/catalog"

const description =
  "Espátulas de moldeado, escurridoras y limpiadoras para instalar láminas de polarizado, cintas nano antideslizantes para estribo y protector nano carbón para filo de puerta. Venta en Guayaquil, Samborondón y Durán."

export const metadata: Metadata = {
  title: "Espátulas y accesorios para instalar láminas",
  description,
  alternates: { canonical: "/accesorios" },
  openGraph: openGraphFor("/accesorios", "Espátulas y accesorios de polarizado en Guayaquil | NanoWindowsFilm", description),
}

const tools = installationProducts.filter((p) => p.group === "Instalación")
const protection = installationProducts.filter((p) => p.group === "Protección")

export default function AccesoriosPage() {
  return (
    <>
      <CategoryIntro
        path="/accesorios"
        crumb="Accesorios de instalación"
        title="Espátulas y accesorios para instalar láminas"
        quoteMessage="¡Hola! Quiero cotizar accesorios de instalación."
        image={{ src: "/images/espatula-tela.jpg", alt: "Espátulas rectangulares azules con tela antirayas junto a rollos de lámina", crop: "origin-top-left scale-[1.1]" }}
      >
        <p>
          Herramientas para cada etapa de la instalación de láminas de control solar: moldear, escurrir el agua y limpiar sin
          rayar. Para talleres, instaladores y para quien instala por su cuenta.
        </p>
        <p>También tenemos cintas antideslizantes para estribos y protector transparente para el filo de las puertas.</p>
      </CategoryIntro>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display mb-12 text-4xl text-foreground md:text-5xl">Espátulas de instalación</h2>
        <ProductGrid products={tools} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <h2 className="display mb-12 text-4xl text-foreground md:text-5xl">Protección para estribos y puertas</h2>
        <ProductGrid products={protection} />
      </section>

      <CrossLinks current="/accesorios" />
    </>
  )
}
