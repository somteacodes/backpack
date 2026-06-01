import { useState } from 'react'
import { Button } from '#/components/ui/Button'

interface ActionBarProps {
  isApproved: boolean
  isRejected: boolean
  onApprove: () => void
  onReject: () => void
}

const MIN_REASON_LENGTH = 10

export function ActionBar({ isApproved, isRejected, onApprove, onReject }: ActionBarProps) {
  const [reason, setReason] = useState('')
  const [showReason, setShowReason] = useState(false)
  const [error, setError] = useState('')

  const handleReject = () => {
    if (reason.trim().length < MIN_REASON_LENGTH) {
      setError(`Reason must be at least ${MIN_REASON_LENGTH} characters.`)
      return
    }
    setError('')
    onReject()
  }

  if (isApproved) {
    return (
      <section className="bg-success-container-lowest border border-outline-variant rounded-2xl p-5">
        <p className="text-sm text-on-success-container font-semibold">Job approved and costs locked.</p>
      </section>
    )
  }

  if (isRejected) {
    return (
      <section className="bg-error-container-lowest border border-error rounded-2xl p-5">
        <p className="text-sm text-on-error-container font-semibold mb-2">Job returned to operative</p>
        <p className="text-sm text-on-error-container">Reason: {reason || 'No reason provided.'}</p>
      </section>
    )
  }

  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-3">
      <Button variant="primary"  className="w-full" onClick={onApprove}>
        Approve Job
      </Button>

      {!showReason ? (
        <Button variant="danger"   className="w-full" onClick={() => setShowReason(true)}>
          Reject and Return
        </Button>
      ) : (
        <div className="flex flex-col gap-2">
          <label htmlFor="rejection-reason" className="sr-only">Rejection Reason</label>
          <textarea
            id="rejection-reason"
            className="w-full bg-surface border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-error focus:ring-1 focus:ring-error resize-none placeholder:text-on-surface/80"
            placeholder="Enter reason for return..."
            rows={3}
            value={reason}
            onChange={(e) => { setReason(e.target.value); setError('') }}
          />
          {error && <p className="text-xs text-error" role="alert">{error}</p>}
          <Button variant="danger"   className="w-full" onClick={handleReject}>
            Confirm Reject
          </Button>
        </div>
      )}
    </section>
  )
}
