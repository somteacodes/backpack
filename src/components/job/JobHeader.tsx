import { ArrowLeft } from 'lucide-react'
import { Link } from '@tanstack/react-router'

interface JobHeaderProps {
  jobId: string
  status: 'awaiting_review' | 'ready_for_billing'
}

const statusLabel: Record<JobHeaderProps['status'], string> = {
  awaiting_review: 'Awaiting Review',
  ready_for_billing: 'Ready for Billing',
}

export function JobHeader({ jobId, status }: JobHeaderProps) {
  return (
    <header className="mb-6 pb-4 border-b border-surface-variant flex flex-col gap-2">
      <Link to="/" className="inline-flex items-center text-on-surface text-xs uppercase tracking-widest font-bold hover:text-surface hover:bg-on-surface transition-colors p-2 rounded w-fit">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Job queue
      </Link>
      <div className="flex items-center gap-3">
        <h2 className="  text-on-surface">Job {jobId}</h2>
        <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
          status === 'ready_for_billing'
            ? 'bg-success-container text-on-success-container'
            : 'bg-warning-container text-on-warning-container'
        }`}>
          {statusLabel[status]}
        </span>
      </div>
    </header>
  )
}
