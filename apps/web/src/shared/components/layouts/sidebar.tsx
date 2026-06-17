import { Link, useRouterState } from '@tanstack/react-router'
import {
  CreditCard,
  LayoutDashboard,
  Receipt,
  Settings,
  Wallet,
} from 'lucide-react'

import { cn } from '@/shared/lib/utils'

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, enabled: true },
  { label: 'Accounts', href: '/accounts', icon: Wallet, enabled: false },
  { label: 'Transactions', href: '/transactions', icon: Receipt, enabled: false },
  { label: 'Cards', href: '/cards', icon: CreditCard, enabled: false },
  { label: 'Settings', href: '/settings', icon: Settings, enabled: false },
]

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b px-6">
        <Link to="/dashboard" className="flex items-center gap-2 font-semibold">
          <Wallet className="h-5 w-5 text-sidebar-primary" />
          <span>FinanceOS</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          if (!item.enabled) {
            return (
              <span
                key={item.label}
                className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground opacity-50"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </span>
            )
          }

          return (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                isActive && 'bg-sidebar-accent text-sidebar-accent-foreground font-medium',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
