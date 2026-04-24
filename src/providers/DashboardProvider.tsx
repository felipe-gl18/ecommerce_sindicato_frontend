import { useCallback, useState, type ReactNode } from "react";
import {
  DashboardContext,
  type DashboardOrders,
  type DashboardProducts,
} from "../contexts/DashboardContext";
import { apiFetch } from "../lib/api";

export default function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] = useState<DashboardProducts | null>(null);
  const [orders, setOrders] = useState<DashboardOrders | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const refreshProducts = useCallback(async () => {
    try {
      const response = await apiFetch<DashboardProducts>(`/dashboard/products`);
      setProducts(response);
    } catch (err) {
      console.error("ERRO AO BUSCAR PRODUTOS:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshOrders = useCallback(async () => {
    try {
      const response = await apiFetch<DashboardOrders>(`/dashboard/orders`);
      setOrders(response);
    } catch (err) {
      console.error("ERRO AO BUSCAR ORDEMS:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        products,
        setProducts,
        orders,
        setOrders,
        refreshProducts,
        refreshOrders,
        isLoading,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}
