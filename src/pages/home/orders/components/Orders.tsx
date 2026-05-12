import { useEffect } from "react";
import { DataTable } from "../../../../components/DataTable";
import { useOrders } from "../../../../contexts/OrdersContext";
import { ordersColumns } from "../columns";
import OrdersNotFound from "./OrdersNotFound";
import { useAuth } from "../../../../contexts/AuthContext";
import { Spinner } from "../../../../components/ui/spinner";

export default function Orders() {
  const { user } = useAuth();
  const { orders, refreshOrders, isLoading } = useOrders();

  useEffect(() => {
    if (!user?.storeSlug) return;

    refreshOrders();
  }, [user?.storeSlug, refreshOrders]);

  if (isLoading)
    return (
      <div className="w-full flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );

  if (orders && orders.length === 0) {
    return <OrdersNotFound />;
  }

  return (
    <div className="w-full h-full flex justify-center  container py-10 px-6">
      <DataTable columns={ordersColumns} data={orders ?? []} />
    </div>
  );
}
