import type { Metadata } from "next"
import { openGraphFor } from "@/lib/site"
import { CategoryIntro, CrossLinks } from "@/components/category-intro"
import { TintComparator } from "@/components/tint-comparator"
import { FilmTable } from "@/components/film-table"
import { Faq } from "@/components/faq"

const description =
  "Láminas de control solar para vehículos en Guayaquil: Series AK y BK en tonos de 5 %, 15-17 % y 30-34 %. Rechazo UV hasta 100 % y hasta 85,6 % de energía solar. Ficha técnica y cotización por WhatsApp."

export const metadata: Metadata = {
  title: "Láminas de control solar para autos Series AK y BK",
  description,
  alternates: { canonical: "/laminas" },
  openGraph: openGraphFor("/laminas", "Láminas de control solar AK y BK en Guayaquil | NanoWindowsFilm", description),
}

export default function LaminasPage() {
  return (
    <>
      <CategoryIntro
        path="/laminas"
        crumb="Láminas AK y BK"
        title="Láminas de control solar para autos en Guayaquil"
        quoteMessage="¡Hola! Quiero cotizar láminas de control solar AK / BK."
        image={{ src: "/images/finished-car.jpg", alt: "SUV gris con láminas de control solar oscuras en las ventanas" }}
      >
        <p>
          Vendemos láminas de seguridad y control solar Series AK y BK para carros, camionetas, SUV y vehículos comerciales.
          Bloquean los rayos UV, bajan el calor dentro del vehículo y dan privacidad sin perder visibilidad al conducir.
        </p>
        <p>Entregamos en Guayaquil, Samborondón y Durán. No realizamos la instalación.</p>
      </CategoryIntro>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display mb-10 text-4xl text-foreground md:text-5xl">Compara los tonos</h2>
        <TintComparator />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <h2 className="display text-4xl text-foreground md:text-5xl">Ficha técnica</h2>
        <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          TSER es el porcentaje total de energía solar que la lámina rechaza: mientras más alto, menos calor entra al vehículo.
          Todas tienen un grosor de 4 MIL.
        </p>
        <FilmTable />
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 md:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="display text-4xl text-foreground md:text-5xl">Preguntas sobre láminas</h2>
        <Faq
          items={[
            {
              q: "¿Cuál es la diferencia entre la Serie AK y la Serie BK?",
              a: "La Serie AK bloquea entre el 99 y el 100 % de los rayos UV y rechaza más infrarrojo en cada tono. La Serie BK es de alta definición, con una capa antirrayas de dureza 3H.",
            },
            {
              q: "¿Qué significa el porcentaje de cada lámina?",
              a: "Es la luz visible que deja pasar. Una lámina de 5 % deja pasar muy poca luz (máxima privacidad); una de 34 % deja pasar más y se ve mejor a través de ella, sobre todo de noche.",
            },
            {
              q: "¿Qué lámina rechaza más calor?",
              a: "Las de 5 %: la AK05 rechaza el 85,6 % de la energía solar y la BK05, el 85,3 %.",
            },
            {
              q: "¿Instalan la lámina?",
              a: "No. Vendemos la lámina y las herramientas para instalarla. Puedes llevarla a tu instalador de confianza.",
            },
          ]}
        />
      </section>

      <CrossLinks current="/laminas" />
    </>
  )
}
