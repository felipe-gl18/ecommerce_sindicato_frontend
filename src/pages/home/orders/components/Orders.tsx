import { useEffect } from "react";
import { DataTable } from "../../../../components/DataTable";
import { useOrders } from "../../../../contexts/OrdersContext";
import { ordersColumns } from "../columns";
import OrdersNotFound from "./OrdersNotFound";

export default function Orders() {
  const { orders, refreshOrders, isLoading } = useOrders();

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  if (isLoading) return <div>Loading...</div>;
  if (orders.length == 0) return <OrdersNotFound />;

  return (
    <div className="w-full h-full flex justify-center  container py-10 px-6">
      <DataTable columns={ordersColumns} data={orders} />
    </div>
  );
}
