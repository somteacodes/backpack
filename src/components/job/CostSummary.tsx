import { Lock } from 'lucide-react'
import { formatCurrency } from '#/lib/costing'

interface CostSummaryProps {
  labourTotal: number
  labourHours: number
  materialTotal: number
  plantTotal: number
  vehicleCost: number
  grandTotal: number
  rateCard: string
  locked?: boolean
}

export function CostSummary({ labourTotal, labourHours, materialTotal, plantTotal, vehicleCost, grandTotal, rateCard, locked }: CostSummaryProps) {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
      <header className="flex justify-between items-center">
        <h3 className="text-base font-semibold text-on-surface">
          {locked && <Lock className="h-4 w-4 inline mr-1.5 -mt-0.5 text-on-surface/80" />}
          Cost Summary
        </h3>
        <span className="text-[0.65rem] uppercase tracking-widest text-on-surface/80 bg-surface px-2 py-0.5 rounded border border-surface-variant font-bold">
          Rate Card: {rateCard}
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <CostRow label={`Labour (${labourHours} hrs)`} value={labourTotal} />
        <CostRow label="Materials" value={materialTotal} />
        <CostRow label="Plant" value={plantTotal} />
        <CostRow label="Vehicle" value={vehicleCost} />
      </div>

      <div className="border-t border-outline-variant/30 pt-4 mt-1 flex justify-between items-end">
        <span className="text-base font-semibold text-on-surface">Total Claim</span>
        <span className="text-[1.5rem] font-bold text-on-surface">{formatCurrency(grandTotal)}</span>
      </div>
    </section>
  )
}

function CostRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between items-center text-sm text-on-surface-variant">
      <span>{label}</span>
      <span className="text-on-surface">{formatCurrency(value)}</span>
    </div>
  )
}
