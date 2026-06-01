import type { PlantEntry } from '#/data/job'
import { calcPlantTotal, formatCurrency } from '#/lib/costing'

interface PlantToolsTableProps {
  items: PlantEntry[]
  locked?: boolean
  onUpdateItem?: (id: string, patch: Partial<Pick<PlantEntry, 'durationDays' | 'ratePerDay'>>) => void
}

export function PlantToolsTable({ items, locked, onUpdateItem }: PlantToolsTableProps) {
  if (items.length === 0) {
    return (
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5">
        <h3 className="text-base font-semibold text-on-surface mb-4">Plant and Tools</h3>
        <p className="text-sm text-on-surface-variant">No plant or tools logged.</p>
      </section>
    )
  }

  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-surface-variant">
        <h3 className="text-base font-semibold text-on-surface">Plant and Tools</h3>
      </div>
      <table className="w-full text-left border-collapse">
        <thead className="bg-surface">
          <tr>
            <th className="uppercase  text-on-surface/80 px-5 py-2 border-b border-surface-variant ">Item</th>
            <th className="uppercase  text-on-surface/80 px-5 py-2 border-b border-surface-variant  text-right">Duration (days)</th>
            <th className="uppercase  text-on-surface/80 px-5 py-2 border-b border-surface-variant  text-right">Rate</th>
            <th className="uppercase  text-on-surface/80 px-5 py-2 border-b border-surface-variant  text-right">Total</th>

          </tr>
        </thead>
        <tbody className="text-sm text-on-surface">
          {items.map((item) => (
            <tr key={item.id} className="border-b border-surface-variant last:border-0">
              <td className="px-5 py-2">{item.description}</td>
              <td className="px-5 py-2 text-right">
                {locked ? (
                  item.durationDays
                ) : (
                  <input
                    type="number"
                    min={0}
                    value={item.durationDays}
                    onChange={(e) => onUpdateItem?.(item.id, { durationDays: Math.max(0, Number(e.target.value)) })}
                    className="w-16 text-right bg-surface border border-outline-variant rounded px-1 py-0.5 text-sm"
                  />
                )}
              </td>
              <td className="px-5 py-2 text-right">
                {locked ? (
                  formatCurrency(item.ratePerDay)
                ) : (
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={item.ratePerDay}
                    onChange={(e) => onUpdateItem?.(item.id, { ratePerDay: Math.max(0, Number(e.target.value)) })}
                    className="w-20 text-right bg-surface border border-outline-variant rounded px-1 py-0.5 text-sm"
                  />
                )}
              </td>
              <td className="px-5 py-2 text-right">{formatCurrency(calcPlantTotal(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
