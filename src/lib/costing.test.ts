import { describe, expect, test } from 'vitest'
import { calcLabourTotal, calcLineItemTotal, calcPlantTotal, calcTotal, calcVehicleTotal, sumLineItems, sumPlantItems } from '#/lib/costing'
import type { DailyLog, LineItem, PlantEntry } from '#/data/job'

describe('calcLineItemTotal', () => {
  test('multiplies quantity by unit cost', () => {
    const item: LineItem = { id: '1', description: 'LED Lamp', quantity: 2, unitCost: 87.50 }
    expect(calcLineItemTotal(item)).toBe(175.00)
  })

  test('returns 0 for zero quantity', () => {
    expect(calcLineItemTotal({ id: '1', description: 'X', quantity: 0, unitCost: 50 })).toBe(0)
  })
})

describe('calcPlantTotal', () => {
  test('multiplies duration by rate per day', () => {
    const item: PlantEntry = { id: '1', description: 'MEWP', durationDays: 1, ratePerDay: 280 }
    expect(calcPlantTotal(item)).toBe(280)
  })

  test('handles multi-day plant', () => {
    expect(calcPlantTotal({ id: '1', description: 'X', durationDays: 3, ratePerDay: 150 })).toBe(450)
  })
})

describe('calcLabourTotal', () => {
  test('multiplies total hours by labour rate', () => {
    const logs: DailyLog[] = [
      { date: '', operative: '', startTime: '', endTime: '', hours: 6.25, flags: [] },
      { date: '', operative: '', startTime: '', endTime: '', hours: 4.25, flags: [] },
    ]
    expect(calcLabourTotal(logs, 65)).toBe(682.50)
  })

  test('returns 0 for empty logs', () => {
    expect(calcLabourTotal([], 65)).toBe(0)
  })
})

describe('calcVehicleTotal', () => {
  test('returns daily rate as vehicle cost', () => {
    expect(calcVehicleTotal(95)).toBe(95)
  })
})

describe('calcTotal', () => {
  test('sums all cost categories to correct total', () => {
    expect(calcTotal({ labour: 682.50, materials: 235, plant: 280, vehicle: 95 })).toBe(1292.50)
  })
})

describe('sumLineItems', () => {
  test('sums multiple line items', () => {
    const items: LineItem[] = [
      { id: '1', description: 'A', quantity: 2, unitCost: 10 },
      { id: '2', description: 'B', quantity: 3, unitCost: 5 },
    ]
    expect(sumLineItems(items)).toBe(35)
  })
})

describe('sumPlantItems', () => {
  test('sums multiple plant items', () => {
    const items: PlantEntry[] = [
      { id: '1', description: 'A', durationDays: 2, ratePerDay: 100 },
      { id: '2', description: 'B', durationDays: 1, ratePerDay: 50 },
    ]
    expect(sumPlantItems(items)).toBe(250)
  })
})
