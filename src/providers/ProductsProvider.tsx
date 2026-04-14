import { useCallback, useState } from "react";
import {
  ProductsContext,
  type AddProduct,
  type Product,
  type UpdateProduct,
} from "../contexts/ProductsContext";
import { useAuth } from "../contexts/AuthContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";
import { useModal } from "../contexts/ModalContext";

export default function ProductsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const { openModal, closeModal } = useModal();

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProducts = useCallback(async () => {
    try {
      const response = await apiFetch<Product[]>(
        `/products/${user?.storeSlug}`,
      );
      setProducts(response);
    } catch (err) {
      console.error("ERRO AO BUSCAR PRODUTOS:", err);
    } finally {
      setIsLoading(false);
    }
  }, [user?.storeSlug]);

  const addProduct = useCallback(
    async (data: AddProduct, file: File | null) => {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!file) {
        toast.error("Please, provide a photo of your product");
        return;
      }

      try {
        const result = await apiFetch<{ id: string }>("/products", {
          method: "POST",
          body: JSON.stringify(data),
        });

        const formData = new FormData();
        formData.append("file", file);

        await fetch(`${apiUrl}/products/upload/${result.id}`, {
          method: "PUT",
          body: formData,
          credentials: "include",
        });
        toast.success("Product created!");
        refreshProducts();
        closeModal();
      } catch (error: unknown) {
        if (error instanceof Error) {
          if (error.message === "Payment account not connected") {
            openModal("paymentProvider");
          }
        }
      }
    },
    [refreshProducts, closeModal, openModal],
  );

  const updateProduct = useCallback(
    async (
      data: UpdateProduct,
      file: File | null,
      productId: string,
      options?: {
        onSuccess?: () => void;
      },
    ) => {
      const apiUrl = import.meta.env.VITE_API_URL;
      try {
        const result = await apiFetch<{ id: string }>(
          `/products/${productId}`,
          {
            method: "PUT",
            body: JSON.stringify(data),
          },
        );

        if (file) {
          const formData = new FormData();
          formData.append("file", file);

          await fetch(`${apiUrl}/products/upload/${result.id}`, {
            method: "PUT",
            body: formData,
            credentials: "include",
          });
        }

        toast.success("Product updated!");
        refreshProducts();
        options?.onSuccess?.();
        closeModal();
      } catch (error: unknown) {
        if (error instanceof Error) {
          if (error.message === "Payment account not connected") {
            openModal("paymentProvider");
          }
        }
      }
    },
    [refreshProducts, closeModal, openModal],
  );

  const deleteProduct = useCallback(
    async (productId: string) => {
      await apiFetch(`/products/${productId}`, {
        method: "DELETE",
      });

      refreshProducts();

      toast.success("Product deleted!");
    },
    [refreshProducts],
  );

  const refreshProduct = useCallback(
    async (productId: string) => {
      setIsLoading(true);
      try {
        const response = await apiFetch<Product>(
          `/products/${user?.storeSlug}/${productId}`,
        );
        setSelectedProduct(response);
      } catch (err) {
        console.error("ERRO AO BUSCAR PRODUTOS:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [user?.storeSlug],
  );

  return (
    <ProductsContext.Provider
      value={{
        products,
        selectedProduct,
        isLoading,
        setProducts,
        refreshProducts,
        refreshProduct,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
