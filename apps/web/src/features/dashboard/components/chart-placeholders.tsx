import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { ChartCard } from '@/features/dashboard/components/chart-card'

const cashFlowData = [
  { month: 'Jan', amount: 0 },
  { month: 'Feb', amount: 0 },
  { month: 'Mar', amount: 0 },
  { month: 'Apr', amount: 0 },
  { month: 'May', amount: 0 },
  { month: 'Jun', amount: 0 },
]

const spendingData = [
  { category: 'Food', amount: 0 },
  { category: 'Transport', amount: 0 },
  { category: 'Bills', amount: 0 },
  { category: 'Other', amount: 0 },
]

export function ChartPlaceholders() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ChartCard title="Cash Flow" description="Monthly income vs expenses">
        <ResponsiveContainer width="100%" height="100%" minHeight={280}>
          <AreaChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" />
            <YAxis />
            <ChartTooltip />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Spending by Category" description="Expense breakdown">
        <ResponsiveContainer width="100%" height="100%" minHeight={280}>
          <BarChart data={spendingData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="category" />
            <YAxis />
            <ChartTooltip />
            <Bar dataKey="amount" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
