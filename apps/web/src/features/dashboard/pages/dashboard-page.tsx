import { lazy, Suspense } from 'react'

import { StatCards } from '@/features/dashboard/components/stat-cards'
import { Badge } from '@/shared/components/ui/badge'
import { useHealth } from '@/shared/hooks/use-health'

const ChartPlaceholders = lazy(() =>
  import('@/features/dashboard/components/chart-placeholders').then((module) => ({
    default: module.ChartPlaceholders,
  })),
)

function ChartSkeleton() {
  return <div className="h-[300px] animate-pulse rounded-xl bg-muted" />
}

export function DashboardPage() {
  const { data, isLoading, isError } = useHealth()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to FinanceOS. Your financial overview will appear here.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">API</span>
          {isLoading && <Badge variant="secondary">Checking...</Badge>}
          {isError && <Badge variant="outline">Offline</Badge>}
          {data?.success && <Badge>{data.data.status}</Badge>}
        </div>
      </div>
      <StatCards />
      <Suspense fallback={<ChartSkeleton />}>
        <ChartPlaceholders />
      </Suspense>
    </div>
  )
}
