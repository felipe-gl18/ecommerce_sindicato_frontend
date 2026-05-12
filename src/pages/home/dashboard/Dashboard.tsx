import { useEffect } from "react";
import { useDashboard } from "../../../contexts/DashboardContext";
import OrdersChart from "./components/OrdersChart";
import ProductsChart from "./components/ProductsChart";
import {
  DollarSign,
  Package,
  Receipt,
  ShoppingCart,
  Warehouse,
} from "lucide-react";
import MetricCard from "../../../components/MetricCard";
import { Spinner } from "../../../components/ui/spinner";
import ProductsNotFound from "../products/components/ProductsNotFound";

export default function Dashboard() {
  const { products, orders, refreshOrders, refreshProducts, isLoading } =
    useDashboard();

  useEffect(() => {
    refreshOrders();
    refreshProducts();
  }, [refreshOrders, refreshProducts]);

  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!products && !orders) {
    return <ProductsNotFound />;
  }

  return (
    <div className="space-y-6 p-6">
      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          icon={<Package size={18} />}
          label="Products"
          value={products?.summary.totalProducts}
        />

        <MetricCard
          icon={<DollarSign size={18} />}
          label="Revenue"
          value={products?.summary.totalRevenue}
        />

        <MetricCard
          icon={<ShoppingCart size={18} />}
          label="Sold"
          value={products?.summary.totalSold}
        />

        <MetricCard
          icon={<Warehouse size={18} />}
          label="Stock"
          value={products?.summary.totalStock}
        />

        <MetricCard
          icon={<Receipt size={18} />}
          label="Orders"
          value={orders?.summary.totalOrders}
        />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">
            Products Overview
          </p>
          <ProductsChart />
        </div>

        <div className="bg-card rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">
            Revenue Over Time
          </p>
          <OrdersChart />
        </div>
      </div>
    </div>
  );
}
