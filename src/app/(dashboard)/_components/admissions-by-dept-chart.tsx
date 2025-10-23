'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { analyticsData } from '@/lib/data';

const chartData = analyticsData.admissionsByDept;

const chartConfig = {
  admissions: {
    label: 'Поступления',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function AdmissionsByDeptChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="department"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="admissions" fill="var(--color-admissions)" radius={8} />
      </BarChart>
    </ChartContainer>
  );
}
