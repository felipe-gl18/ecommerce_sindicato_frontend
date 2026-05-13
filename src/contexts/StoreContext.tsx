import { createContext, useContext } from "react";
import type { Product } from "./ProductsContext";

export type Store = {
  username: string;
  storeSlug: string;
  storeName: string;
  email: string;
  cpfCnpj: string;
  postalCode: string;
};

type StoreContextType = {
  store: Store | null;
  selectedProduct: Product | null;
  refreshStore: (slug: string) => Promise<void>;
  products: Product[] | null;
  refreshProducts: (slug: string) => Promise<void>;
  refreshProduct: (slug: string, productId: string) => Promise<void>;
  isLoading: boolean;
};

export const StoreContext = createContext<StoreContextType>({
  store: null,
  selectedProduct: null,
  refreshStore: async () => {},
  products: null,
  refreshProducts: async () => {},
  refreshProduct: async () => {},
  isLoading: true,
});

export const useStore = () => useContext(StoreContext);
