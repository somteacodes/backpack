import { Link, useLocation } from '@tanstack/react-router'
import { Workflow } from 'lucide-react'

const navItems = [
    { to: '/', icon: Workflow, label: 'Jobs' }, 
]

export function Sidebar() {
    const location = useLocation()

    return (
        <aside className="w-60 h-screen fixed left-0 top-0 text-on-primary bg-primary flex flex-col py-4 px-4 border-r border-outline-variant/80 z-50">
            <div className="mb-8 px-2">
                <h2 className="">Backpack</h2>
                <p className="text-on-primary/80 uppercase   mt-1">QS Dashboard</p>
            </div>

            <nav className="flex-1 flex flex-col gap-1">
                {navItems.map((item) => {
                    const isActive = item.label === 'Jobs' && location.pathname === '/'
                    return (
                        <Link
                            key={item.label}
                            to={item.to}
                            className={`flex items-center gap-3 py-2 px-2 rounded-md text-sm transition-colors ${isActive ? 'text-primary font-semibold bg-on-primary' : 'text-on-primary/80 hover:text-primary hover:bg-primary'}`}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    )
                })}
            </nav>

            <div className="mt-auto pt-4 border-t border-on-primary/50 px-2 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-sm font-bold">
                    SA
                </div>
                <div className="flex flex-col">
                    <span className="text-on-primary text-sm">Somto Anunobi</span>
                    <span className="text-on-primary/80 text-sm uppercase tracking-wider">QS</span>
                </div>
            </div>
        </aside>
    )
}
