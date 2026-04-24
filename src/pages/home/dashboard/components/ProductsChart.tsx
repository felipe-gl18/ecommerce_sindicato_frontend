import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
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
  stock: {
    label: "stock",
    color: "#2563eb",
  },
  sold: {
    label: "sold",
    color: "#60a5fa",
  },
} satisfies ChartConfig;

export default function ProductsChart() {
  const { products, refreshProducts } = useDashboard();

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  return (
    <ChartContainer config={chartConfig} className="min-h-[426px] w-full">
      <BarChart accessibilityLayer data={products?.chart}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 10)}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="stock" fill="var(--color-stock)" radius={4} />
        <Bar dataKey="sold" fill="var(--color-sold)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
