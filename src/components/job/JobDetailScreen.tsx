import { useState } from 'react'
import { jobData } from '#/data/job'
import type { LineItem, PlantEntry } from '#/data/job'
import { calcLabourTotal, calcVehicleTotal, sumLineItems, sumPlantItems, calcTotal } from '#/lib/costing'
import { JobHeader } from './JobHeader'
import { DailyLogsPanel } from './DailyLogsPanel'
import { MaterialsTable } from './MaterialsTable'
import { PlantToolsTable } from './PlantToolsTable'
import { VehiclePanel } from './VehiclePanel'
import { CostSummary } from './CostSummary'
import { ActionBar } from './ActionBar'
import { OverlapFlag } from './OverlapFlag'
import { Card, CardContent } from '#/components/ui/Card'

export function JobDetailScreen() {
  const [materials, setMaterials] = useState<LineItem[]>(jobData.materials)
  const [plant, setPlant] = useState<PlantEntry[]>(jobData.plant)
  const [isApproved, setIsApproved] = useState(jobData.isApproved)
  const [isRejected, setIsRejected] = useState(false)
  const status = isApproved ? 'ready_for_billing' : 'awaiting_review'

  const labourTotal = calcLabourTotal(jobData.dailyLogs, jobData.labourRate)
  const materialTotal = sumLineItems(materials)
  const plantTotal = sumPlantItems(plant)
  const vehicleCost = calcVehicleTotal(jobData.vehicle.dailyRate)
  const grandTotal = calcTotal({ labour: labourTotal, materials: materialTotal, plant: plantTotal, vehicle: vehicleCost })
  const totalHours = jobData.dailyLogs.reduce((s, l) => s + l.hours, 0)

  const handleUpdateMaterial = (id: string, patch: Partial<Pick<LineItem, 'quantity' | 'unitCost'>>) => {
    setMaterials((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))
  }

  const handleUpdatePlant = (id: string, patch: Partial<Pick<PlantEntry, 'durationDays' | 'ratePerDay'>>) => {
    setPlant((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  const handleApprove = () => {
    setIsApproved(true)
  }

  const handleReject = () => {
    setIsRejected(true)
  }

  return (
    <div className="flex flex-col gap-2">
      <JobHeader jobId={jobData.jobId} status={status} />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-4 text-on-surface">
          <Card>
            <CardContent>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
                <div>
                  <dt className="text-sm uppercase tracking-widest text-on-surface/80 font-semibold">Asset</dt>
                  <dd className="mt-1">{jobData.asset}</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-widest text-on-surface/80 font-semibold">Category</dt>
                  <dd className="mt-1">{jobData.category}</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-widest text-on-surface/80 font-semibold">Submitted</dt>
                  <dd className="mt-1">{jobData.submittedDate}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <OverlapFlag overlaps={jobData.overlaps} />
          <DailyLogsPanel logs={jobData.dailyLogs} />
          <MaterialsTable items={materials} locked={isApproved} onUpdateItem={handleUpdateMaterial} />
          <PlantToolsTable items={plant} locked={isApproved} onUpdateItem={handleUpdatePlant} />
          <VehiclePanel {...jobData.vehicle} />

          <div className="h-4" />
        </div>

        {/* Right Column — Sticky */}
        <div className="relative">
          <div className="sticky top-5 flex flex-col gap-4">
            <CostSummary
              labourTotal={labourTotal}
              labourHours={totalHours}
              materialTotal={materialTotal}
              plantTotal={plantTotal}
              vehicleCost={vehicleCost}
              grandTotal={grandTotal}
              rateCard={jobData.rateCard}
              locked={isApproved}
            />
            <ActionBar
              isApproved={isApproved}
              isRejected={isRejected}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
