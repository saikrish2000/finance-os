import { createRootRoute, Outlet, type ErrorComponentProps } from '@tanstack/react-router'
import { Toaster } from 'sonner'

import { QueryProvider } from '@/app/providers/query-provider'
import { ThemeProvider } from '@/app/providers/theme-provider'
import { ErrorPage } from '@/shared/components/error-page'
import { LoadingPage } from '@/shared/components/loading-page'

export const Route = createRootRoute({
  component: RootComponent,
  pendingComponent: LoadingPage,
  errorComponent: RootErrorComponent,
})

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred.'
  return <ErrorPage message={message} onRetry={reset} />
}

function RootComponent() {
  return (
    <ThemeProvider>
      <QueryProvider>
        <Outlet />
        <Toaster richColors position="top-right" />
      </QueryProvider>
    </ThemeProvider>
  )
}
