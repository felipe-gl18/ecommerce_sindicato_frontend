import { useCallback, useState } from "react";
import { StoreContext, type Store } from "../contexts/StoreContext";
import type { Product } from "../contexts/ProductsContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshStore = useCallback(async (slug: string) => {
    try {
      const response = await apiFetch<Store>(
        `/users/store/${slug}`,
        {},
        (error) => toast.error(error.message),
      );
      setStore(response);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshProducts = useCallback(async (slug: string) => {
    try {
      const response = await apiFetch<Product[]>(
        `/products/${slug}`,
        {},
        (error) => toast.error(error.message),
      );
      console.log(response);
      setProducts(response);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshProduct = useCallback(
    async (slug: string, productId: string) => {
      setIsLoading(true);
      try {
        const response = await apiFetch<Product>(
          `/products/${slug}/${productId}`,
          {},
          (error) => toast.error(error.message),
        );
        console.log(response);
        setSelectedProduct(response);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return (
    <StoreContext.Provider
      value={{
        store,
        refreshStore,
        products,
        refreshProducts,
        refreshProduct,
        selectedProduct,
        isLoading,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
