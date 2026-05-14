import { useCallback, useEffect, useState } from "react";
import {
  StoreContext,
  type BillingType,
  type Cart,
  type CartItem,
  type Store,
} from "../contexts/StoreContext";
import type { Product } from "../contexts/ProductsContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";
import type { Order } from "../contexts/OrdersContext";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store, setStore] = useState<Store | null>(null);
  const [cart, setCart] = useState<Cart | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
      setProducts(response);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshOrders = useCallback(async () => {
    try {
      const response = await apiFetch<Order[]>(`/orders`, {}, (error) =>
        toast.error(error.message),
      );
      console.log(response);
      setOrders(response);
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

  const addProductToCart = useCallback(async (cartItem: CartItem) => {
    setIsLoading(true);
    try {
      setCart((previous) => (previous ? [...previous, cartItem] : [cartItem]));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeProductFromCart = useCallback(async (productId: string) => {
    setIsLoading(true);
    try {
      setCart((previous) =>
        previous!.filter((item) => item.productId !== productId),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const decreaseProductQuantity = useCallback(async (productId: string) => {
    setIsLoading(true);
    try {
      setCart((previous) =>
        previous!.map((item) => {
          if (item.productId !== productId) return item;
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const increaseProductQuantity = useCallback(async (productId: string) => {
    setIsLoading(true);
    try {
      setCart((previous) =>
        previous!.map((item) => {
          if (item.productId !== productId) return item;
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createOrder = useCallback(
    async (billingType: BillingType) => {
      setIsLoading(true);
      try {
        const items = cart!.map(({ productId, quantity }) => {
          return { productId, quantity };
        });
        const response = await apiFetch<{ invoiceUrl: string }>("/orders", {
          method: "POST",
          body: JSON.stringify({
            items,
            slug: store?.storeSlug,
            billingType,
          }),
        });
        setCart(null);
        window.open(response.invoiceUrl, "_blank");
      } finally {
        setIsLoading(false);
      }
    },
    [cart, store],
  );

  const deleteOrder = useCallback(async () => {
    console.log("order deleted");
  }, []);

  useEffect(() => {
    const cart = localStorage.getItem("cart");
    if (!cart) return;
    setCart(JSON.parse(cart));
  }, []);

  useEffect(() => {
    if (cart) {
      return localStorage.setItem("cart", JSON.stringify(cart));
    }
    localStorage.clear();
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        store,
        cart,
        refreshStore,
        products,
        orders,
        refreshProducts,
        refreshProduct,
        refreshOrders,
        addProductToCart,
        removeProductFromCart,
        decreaseProductQuantity,
        increaseProductQuantity,
        createOrder,
        deleteOrder,
        selectedProduct,
        isLoading,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
