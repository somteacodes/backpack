import { AlertTriangle } from 'lucide-react'
import type { DailyLog } from '#/data/job'

export function DailyLogsPanel({ logs }: Readonly<{ logs: DailyLog[] }>) {

  return (
    <section className="bg-surface-container-lowest text-on-surface border border-outline-variant rounded-2xl p-5">
      <h4 className="mb-4">Daily Logs</h4>
      <div className="flex flex-col gap-4">
        {logs.map((log, i) => (
          <article key={i} className="pb-4 border-b border-surface-variant last:border-0 last:pb-0">
            <h6 className="   mb-1">Day {i + 1} ({log.date})</h6>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 ">
              <span>Operative: {log.operative}</span>
              
              <span>Start: <span className=" text-on-surface">{log.startTime}</span></span>
              
              <span>End: <span className=" text-on-surface">{log.endTime}</span></span>
              
              <span>Duration: <span className=" text-warning font-medium">{log.hours} hrs</span></span>
            </div>
            {log.flags.includes('manual_entry') && (
              <div className="mt-2   bg-warning-container p-2 text-on-warning-container flex items-start gap-2">
                <AlertTriangle className="h-4 w-4  mt-0.5 shrink-0" />
                Manual time entry: start time was entered manually by operative.
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
