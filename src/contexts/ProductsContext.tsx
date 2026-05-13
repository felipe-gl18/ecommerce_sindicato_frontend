import { createContext, useContext } from "react";

export type Product = {
  id: string;
  name: string;
  description: string;
  weight: number;
  price: number;
  stock: number;
  soldCount: number;
  image: string;
};

export type AddProduct = {
  name: string;
  description: string;
  weight: string;
  stock: number;
  price: number;
};

export type UpdateProduct = {
  name: string;
  description: string;
  weight: string;
  stock: number;
  price: number;
};

type ProductsContextType = {
  products: Product[] | null;
  selectedProduct: Product | null;
  isLoading: boolean;
  setProducts: React.Dispatch<React.SetStateAction<Product[] | null>>;
  refreshProducts: () => Promise<void>;
  refreshProduct: (productId: string) => Promise<void>;
  addProduct: (
    data: AddProduct,
    file: File | null,
    options?: {
      onSuccess?: () => void;
    },
  ) => Promise<void>;
  updateProduct: (
    data: UpdateProduct,
    file: File | null,
    productId: string,
    options?: {
      onSuccess?: () => void;
    },
  ) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
};

export const ProductsContext = createContext<ProductsContextType>({
  products: [],
  selectedProduct: null,
  isLoading: true,
  setProducts: () => {},
  refreshProducts: async () => {},
  refreshProduct: async () => {},
  addProduct: async () => {},
  updateProduct: async () => {},
  deleteProduct: async () => {},
});

export const useProducts = () => useContext(ProductsContext);
