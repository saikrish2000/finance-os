import { AuthLayout } from '@/features/auth/components/auth-layout'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'

export function LoginPage() {
  return (
    <AuthLayout>
      <div className="space-y-4">
        <div className="space-y-2">
          <Input type="email" placeholder="Email" aria-label="Email" disabled />
          <Input type="password" placeholder="Password" aria-label="Password" disabled />
        </div>
        <Button className="w-full" disabled>
          Sign in
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Authentication will be available in Milestone 2
        </p>
      </div>
    </AuthLayout>
  )
}
