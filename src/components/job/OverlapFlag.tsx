import { AlertTriangle } from 'lucide-react'
import type { Overlap } from '#/data/job'

export function OverlapFlag({ overlaps }: { overlaps: Overlap[] }) {
  if (overlaps.length === 0) return null

  return (
    <section className="  bg-error-container text-on-error-container p-4 rounded-r-xl text-sm  flex items-start gap-3">
      <AlertTriangle className="h-5 w-5   mt-0.5 shrink-0" />
      <div>
        <p className="font-semibold   mb-1">Overlap Detected</p>
        {overlaps.map((overlap, i) => (
          <p key={i}>
            {overlap.operative} logged time on {overlap.conflictingJobId} during {overlap.timeRange} on {overlap.date}.
          </p>
        ))}
      </div>
    </section>
  )
}
