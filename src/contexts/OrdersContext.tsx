import { createContext, useContext } from "react";

export type OrderStatus = "PAID" | "PENDINDG" | "EXPIRED";

export type Buyer = {
  username: string;
  email: string;
};

type OrdersItemProduct = {
  name: string;
  image: string;
};

export type OrdersItem = {
  productId: string;
  id: string;
  name: string;
  quantity: number;
  price: number;
  product: OrdersItemProduct;
};

export type Order = {
  id: string;
  name: string;
  status: OrderStatus;
  total: number;
  buyer: Buyer;
  weight: number;
  createdAt: string;
  items: OrdersItem[];
};

type OrdersContextType = {
  orders: Order[];
  selectedOrder: Order | null;
  isLoading: boolean;
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  refreshOrders: () => Promise<void>;
  refreshOrder: (productId: string) => Promise<void>;
};

export const OrdersContext = createContext<OrdersContextType>({
  orders: [],
  selectedOrder: null,
  isLoading: true,
  setOrders: () => {},
  refreshOrders: async () => {},
  refreshOrder: async () => {},
});

export const useOrders = () => useContext(OrdersContext);
