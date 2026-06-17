import { createFileRoute } from '@tanstack/react-router'

import { DashboardPage } from '@/features/dashboard/pages/dashboard-page'
import { DashboardLayout } from '@/shared/components/layouts/dashboard-layout'

export const Route = createFileRoute('/dashboard')({
  component: DashboardRoute,
})

function DashboardRoute() {
  return (
    <DashboardLayout>
      <DashboardPage />
    </DashboardLayout>
  )
}
