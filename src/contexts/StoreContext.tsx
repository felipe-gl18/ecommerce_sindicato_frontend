import { createContext, useContext } from "react";
import type { Product } from "./ProductsContext";
import type { Order } from "./OrdersContext";

export type Store = {
  username: string;
  storeSlug: string;
  storeName: string;
  email: string;
  cpfCnpj: string;
  postalCode: string;
};

export type CartItem = {
  name: string;
  description: string;
  productId: string;
  image: string;
  price: number;
  quantity: number;
};

export type Cart = CartItem[];

export type BillingType = "PIX" | "CREDIT_CARD";

type StoreContextType = {
  store: Store | null;
  selectedProduct: Product | null;
  cart: Cart | null;
  refreshStore: (slug: string) => Promise<void>;
  products: Product[] | null;
  orders: Order[] | null;
  refreshProducts: (slug: string) => Promise<void>;
  refreshOrders: () => Promise<void>;
  refreshProduct: (slug: string, productId: string) => Promise<void>;
  addProductToCart: (cartItem: CartItem) => Promise<void>;
  removeProductFromCart: (productId: string) => Promise<void>;
  decreaseProductQuantity: (productId: string) => Promise<void>;
  increaseProductQuantity: (productId: string) => Promise<void>;
  createOrder: (billingType: BillingType) => Promise<void>;
  deleteOrder: () => Promise<void>;
  isLoading: boolean;
};

export const StoreContext = createContext<StoreContextType>({
  store: null,
  selectedProduct: null,
  cart: null,
  refreshStore: async () => {},
  products: null,
  orders: null,
  refreshProducts: async () => {},
  refreshProduct: async () => {},
  refreshOrders: async () => {},
  addProductToCart: async () => {},
  removeProductFromCart: async () => {},
  decreaseProductQuantity: async () => {},
  increaseProductQuantity: async () => {},
  createOrder: async () => {},
  deleteOrder: async () => {},
  isLoading: true,
});

export const useStore = () => useContext(StoreContext);
