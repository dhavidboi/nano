import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

/** Botón fijo de cotización en móvil: la acción principal siempre a un toque. */
export function MobileQuoteBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
      <a
        id="cta-movil"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-full items-center justify-center gap-2 press rounded-md bg-primary text-base font-semibold text-primary-foreground active:bg-primary/90"
      >
        <WhatsAppIcon />
        Cotizar por WhatsApp
      </a>
    </div>
  )
}
