import { films } from "@/lib/catalog"

const columns = [
  { key: "visibleLight", label: "Luz visible" },
  { key: "uvRejection", label: "Rechazo UV" },
  { key: "irRejection", label: "Rechazo IR" },
  { key: "tser", label: "TSER" },
  { key: "thickness", label: "Grosor" },
  { key: "scratchResistant", label: "Antirrayas" },
] as const

/** Ficha técnica completa de las Series AK y BK. */
export function FilmTable() {
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[640px] text-left">
        <caption className="sr-only">Especificaciones técnicas de las láminas Series AK y BK</caption>
        <thead className="bg-card text-sm text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Código</th>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="px-4 py-3 text-right font-semibold">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {films.map((f) => (
            <tr key={f.code} className="hover:bg-card/60">
              <th scope="row" className="px-4 py-3.5">
                <span className="font-bold text-foreground">{f.code}</span>
                <span className="block text-sm font-normal text-muted-foreground">{f.summary}</span>
              </th>
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3.5 text-right text-foreground">
                  {f[c.key] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
