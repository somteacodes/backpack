export interface LineItem {
  id: string
  description: string
  quantity: number
  unitCost: number
}

export interface PlantEntry {
  id: string
  description: string
  durationDays: number
  ratePerDay: number
}

export interface DailyLog {
  date: string
  operative: string
  startTime: string
  endTime: string
  hours: number
  flags: ('manual_entry' | 'overlap')[]
}

export interface Overlap {
  operative: string
  conflictingJobId: string
  date: string
  timeRange: string
}

export interface JobData {
  jobId: string
  asset: string
  category: string
  submittedDate: string
  status: 'awaiting_review' | 'ready_for_billing'
  rateCard: string
  labourRate: number
  dailyLogs: DailyLog[]
  materials: LineItem[]
  plant: PlantEntry[]
  vehicle: {
    reg: string
    model: string
    assignedTo: string
    arrivedAt: string
    dailyRate: number
  }
  overlaps: Overlap[]
  isApproved: boolean
}

export const jobData: JobData = {
  jobId: 'SCC-2024-04821',
  asset: 'SCC-COL-00412 Tavern Street, Suffolk',
  category: 'Fault repair lamp failure',
  submittedDate: '14 Jan 2025, 09:42',
  status: 'awaiting_review',
  rateCard: 'SCC-2024 V2',
  labourRate: 65,
  isApproved: false,
  dailyLogs: [
    {
      date: '14 Jan 2025',
      operative: 'A. Somto',
      startTime: '07:30',
      endTime: '14:45',
      hours: 6.25,
      flags: ['manual_entry'],
    },
    {
      date: '15 Jan 2025',
      operative: 'A. Somto',
      startTime: '07:45',
      endTime: '12:00',
      hours: 4.25,
      flags: [],
    },
  ],
  materials: [
    { id: 'mat-1', description: 'LED Lamp Unit', quantity: 2, unitCost: 87.50 },
    { id: 'mat-2', description: 'Cable (per metre)', quantity: 15, unitCost: 3.20 },
    { id: 'mat-3', description: 'Fixing Kit', quantity: 1, unitCost: 12.00 },
  ],
  plant: [
    { id: 'plant-1', description: 'MEWP (Aluminium column)', durationDays: 1, ratePerDay: 280 },
  ],
  vehicle: {
    reg: 'SN21 XRT',
    model: 'Toyota Hilux',
    assignedTo: 'S. Anunobi',
    arrivedAt: '07:28, 14 Jan 2025',
    dailyRate: 95,
  },
  overlaps: [
    {
      operative: 'A. Somto',
      conflictingJobId: 'SCC-2024-04819',
      date: '14 Jan 2025',
      timeRange: '08:00 - 09:30',
    },
  ],
}
