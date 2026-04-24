import { createContext, useContext } from "react";

export type DashboardProductsChart = {
  name: string;
  stock: number;
  sold: number;
};

export type DashboardOrdersChart = {
  date: string;
  revenue: number;
};

export type DashboardProductsSummary = {
  totalProducts: number;
  totalRevenue: number;
  totalSold: number;
  totalStock: number;
};

export type DashboardOrdersSummary = {
  totalRevenue: number;
  totalOrders: number;
};

export type DashboardProducts = {
  chart: DashboardProductsChart[];
  summary: DashboardProductsSummary;
};

export type DashboardOrders = {
  chart: DashboardOrdersChart[];
  summary: DashboardOrdersSummary;
};

type DashboardContextType = {
  products: DashboardProducts | null;
  orders: DashboardOrders | null;
  isLoading: boolean;
  setProducts: React.Dispatch<React.SetStateAction<DashboardProducts | null>>;
  setOrders: React.Dispatch<React.SetStateAction<DashboardOrders | null>>;
  refreshProducts: () => Promise<void>;
  refreshOrders: () => Promise<void>;
};

export const DashboardContext = createContext<DashboardContextType>({
  products: null,
  orders: null,
  isLoading: true,
  refreshProducts: async () => {},
  refreshOrders: async () => {},
  setProducts: () => {},
  setOrders: () => {},
});

export const useDashboard = () => useContext(DashboardContext);
