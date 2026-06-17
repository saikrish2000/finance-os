import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'

const stats = [
  { label: 'Balance', value: '$—' },
  { label: 'Income', value: '$—' },
  { label: 'Expenses', value: '$—' },
  { label: 'Savings', value: '$—' },
]

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stat.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
