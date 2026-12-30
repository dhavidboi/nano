"use client"

import { useState } from "react"
import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { cn } from "@/lib/utils"

const interests = ["Láminas AK / BK", "Accesorios de instalación", "Seguridad vehicular"] as const
const buyers = ["Para mi vehículo", "Para mi taller o instalación"] as const

const field =
  "mt-2 w-full rounded-md border border-border bg-input px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"

/** Arma un mensaje de cotización y lo abre en WhatsApp. */
export function QuoteForm() {
  const [name, setName] = useState("")
  const [buyer, setBuyer] = useState<string>(buyers[0])
  const [picked, setPicked] = useState<string[]>([])
  const [vehicle, setVehicle] = useState("")
  const [message, setMessage] = useState("")

  const toggle = (item: string) =>
    setPicked((list) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = [
      "¡Hola! Quiero una cotización.",
      name && `Nombre: ${name}`,
      `Compra: ${buyer}`,
      picked.length > 0 && `Me interesa: ${picked.join(", ")}`,
      vehicle && `Vehículo: ${vehicle}`,
      message && `Detalle: ${message}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer")
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="q-name" className="text-sm font-semibold text-foreground">
          Tu nombre
        </label>
        <input id="q-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Ej.: Carlos Mendoza" />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-foreground">¿Para quién es?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {buyers.map((b) => (
            <label
              key={b}
              className={cn(
                "press flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-3",
                buyer === b ? "border-primary bg-primary/15" : "border-border bg-input hover:border-brand-ink/50",
              )}
            >
              <input type="radio" name="buyer" value={b} checked={buyer === b} onChange={() => setBuyer(b)} className="size-4 accent-[var(--primary)]" />
              <span className="text-foreground">{b}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-foreground">¿Qué te interesa?</legend>
        <div className="mt-2 grid gap-2">
          {interests.map((item) => (
            <label
              key={item}
              className={cn(
                "press flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-3",
                picked.includes(item) ? "border-primary bg-primary/15" : "border-border bg-input hover:border-brand-ink/50",
              )}
            >
              <input type="checkbox" checked={picked.includes(item)} onChange={() => toggle(item)} className="size-4 accent-[var(--primary)]" />
              <span className="text-foreground">{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="q-vehicle" className="text-sm font-semibold text-foreground">
          Vehículo <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <input id="q-vehicle" name="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={field} placeholder="Ej.: Toyota Fortuner 2022" />
      </div>

      <div>
        <label htmlFor="q-message" className="text-sm font-semibold text-foreground">
          Detalle <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <textarea id="q-message" name="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className={field} placeholder="Tono, cantidades, sector de entrega…" />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 press rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
      >
        <WhatsAppIcon />
        Enviar por WhatsApp
      </button>
      <p className="text-sm text-muted-foreground">Se abre WhatsApp con tu mensaje listo; solo tienes que enviarlo.</p>
    </form>
  )
}
