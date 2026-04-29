import { useCallback, useState } from "react";
import { OrdersContext, type Order } from "../contexts/OrdersContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";

export default function OrdersProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshOrders = useCallback(async () => {
    try {
      const response = await apiFetch<Order[]>(
        `/orders/seller-orders`,
        {},
        (error) => toast.error(error.message),
      );
      setOrders(
        response.map((item) => {
          return { ...item, name: item.id?.slice(0, 6) };
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshOrder = useCallback(async (orderId: string) => {
    setIsLoading(true);
    try {
      const response = await apiFetch<Order>(
        `/orders/seller-orders/${orderId}`,
        {},
        (error) => toast.error(error.message),
      );
      setSelectedOrder(response);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <OrdersContext.Provider
      value={{
        orders,
        setOrders,
        selectedOrder,
        isLoading,
        refreshOrders,
        refreshOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}
