import { useCallback, useState } from "react";
import {
  PaymentProviderContext,
  type PaymentProvider,
} from "../contexts/PaymentProviderContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";

export default function PaymentProviderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<boolean>(false);

  const handleActive = useCallback(async () => {
    const response = await apiFetch<{ active: boolean }>("/auth/payment");
    setActive(response.active);
  }, []);

  const addPaymentProvider = useCallback(
    async (
      data: PaymentProvider,
      options?: {
        onSuccess?: (param?: string) => void;
      },
    ) => {
      await apiFetch(
        "/payment-provider/seller-payment-account",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        (error) => toast.error(error.message),
      );
      toast.success("Payment provider registered!");
      options?.onSuccess?.();
    },
    [],
  );

  return (
    <PaymentProviderContext.Provider
      value={{ active, handleActive, addPaymentProvider }}
    >
      {children}
    </PaymentProviderContext.Provider>
  );
}
