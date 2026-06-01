interface VehiclePanelProps {
  reg: string
  model: string
  assignedTo: string
  arrivedAt: string
}

export function VehiclePanel({ reg, model, assignedTo, arrivedAt }: VehiclePanelProps) {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5">
      <h3 className="text-base font-semibold text-on-surface mb-4">Vehicle</h3>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div>
          <dt className=" uppercase  text-on-surface/80">Vehicle</dt>
          <dd className="text-sm text-on-surface mt-1">{reg} — {model}</dd>
        </div>
        <div>
          <dt className=" uppercase  text-on-surface/80">Assigned</dt>
          <dd className="text-sm text-on-surface mt-1">{assignedTo}</dd>
        </div>
        <div>
          <dt className=" uppercase  text-on-surface/80">Arrived</dt>
          <dd className="text-sm text-on-surface mt-1">{arrivedAt}</dd>
        </div>
      </dl>
    </section>
  )
}
