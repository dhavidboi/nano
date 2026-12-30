import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { JsonLd } from "@/components/json-ld"

export type QA = { q: string; a: string }

/** Preguntas frecuentes visibles + datos estructurados FAQPage para Google. */
export function Faq({ items }: { items: QA[] }) {
  return (
    <>
      <Accordion type="single" collapsible className="border-t border-border">
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={`p${i}`} className="border-border">
            <AccordionTrigger className="py-5 text-lg font-semibold text-foreground hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[68ch] pb-5 text-base leading-relaxed text-muted-foreground">{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </>
  )
}
