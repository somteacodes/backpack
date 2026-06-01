import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Sidebar } from '#/components/layout/Sidebar'

export const Route = createRootRoute({
  component: () => (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <main className="flex-1 overflow-y-auto ml-60 p-5 w-full">
        <Outlet />
      </main>
    </div>
  ),
})
