import type { DailyLog, LineItem, PlantEntry } from '#/data/job'

export function calcLineItemTotal(item: LineItem): number {
  return round(item.quantity * item.unitCost)
}

export function calcPlantTotal(item: PlantEntry): number {
  return round(item.durationDays * item.ratePerDay)
}

export function calcLabourTotal(logs: DailyLog[], rate: number): number {
  const hours = logs.reduce((sum, log) => sum + log.hours, 0)
  return round(hours * rate)
}

export function calcVehicleTotal(dailyRate: number): number {
  return round(dailyRate)
}

export interface CostBreakdown {
  labour: number
  materials: number
  plant: number
  vehicle: number
}

export function calcTotal(costs: CostBreakdown): number {
  return round(costs.labour + costs.materials + costs.plant + costs.vehicle)
}

export function sumLineItems(items: LineItem[]): number {
  return round(items.reduce((sum, item) => sum + calcLineItemTotal(item), 0))
}

export function sumPlantItems(items: PlantEntry[]): number {
  return round(items.reduce((sum, item) => sum + calcPlantTotal(item), 0))
}

export function formatCurrency(n: number): string {
  return `£${n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

function round(n: number): number {
  return Math.round(n * 100) / 100
}
