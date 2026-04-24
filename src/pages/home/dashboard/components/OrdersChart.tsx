import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../../../components/ui/chart";
import { useEffect } from "react";
import { useDashboard } from "../../../../contexts/DashboardContext";

const chartConfig = {
  revenue: {
    label: "revenue",
    color: "#2563eb",
  },
} satisfies ChartConfig;

export default function OrdersChart() {
  const { orders, refreshOrders } = useDashboard();

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  return (
    <ChartContainer config={chartConfig} className="min-h-[426px] w-full">
      <BarChart accessibilityLayer data={orders?.chart}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 10)}
        />
        <YAxis
          dataKey="revenue"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
