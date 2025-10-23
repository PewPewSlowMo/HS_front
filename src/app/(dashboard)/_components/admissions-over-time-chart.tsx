'use client';

import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { analyticsData } from '@/lib/data';

const chartData = analyticsData.admissionsOverTime;

const chartConfig = {
  admissions: {
    label: 'Поступления',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

export function AdmissionsOverTimeChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => {
            const date = new Date(value);
            return value;
          }}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillAdmissions" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-admissions)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-admissions)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="admissions"
          type="natural"
          fill="url(#fillAdmissions)"
          stroke="var(--color-admissions)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
