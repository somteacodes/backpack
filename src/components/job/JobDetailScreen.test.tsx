import { describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { JobDetailScreen } from './JobDetailScreen'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: Record<string, unknown>) => <a {...props}>{children as React.ReactNode}</a>,
  Outlet: () => null,
  createRootRoute: () => ({}),
  createRoute: () => ({}),
  createRouter: () => ({}),
  RouterProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  createMemoryHistory: () => ({}),
  useLocation: () => ({ pathname: '/' }),
}))

describe('JobDetailScreen', () => {
  test('approving a job transitions status to Ready for Billing', async () => {
    render(<JobDetailScreen />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: /approve job/i }))

    expect(screen.getByText(/ready for billing/i)).toBeInTheDocument()
    expect(screen.getByText(/approved and costs locked/i)).toBeInTheDocument()
  })

  test('rejecting without reason shows validation error', async () => {
    render(<JobDetailScreen />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: /reject and return/i }))
    await user.click(screen.getByRole('button', { name: /confirm reject/i }))

    expect(screen.getByText(/reason must be at least 10 characters/i)).toBeInTheDocument()
  })

  test('approved job cost cannot be changed — edit controls are removed', async () => {
    render(<JobDetailScreen />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: /approve job/i }))

    // After approval, input fields (edit controls) are removed
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  test('overlap flag displays when operative has simultaneous logs', () => {
    render(<JobDetailScreen />)

    expect(screen.getByText(/overlap detected/i)).toBeInTheDocument()
    expect(screen.getByText(/SCC-2024-04819/)).toBeInTheDocument()
  })
})
