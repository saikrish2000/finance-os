import { Loader2 } from 'lucide-react'

export function LoadingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">Loading FinanceOS...</p>
    </div>
  )
}
