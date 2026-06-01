import { createFileRoute } from '@tanstack/react-router'
import { JobDetailScreen } from '#/components/job/JobDetailScreen'

export const Route = createFileRoute('/')({
  component: JobDetailScreen,
})
