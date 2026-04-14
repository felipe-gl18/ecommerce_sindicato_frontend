import { useCallback, useState } from "react";
import {
  PaymentProviderContext,
  type PaymentProvider,
} from "../contexts/PaymentProviderContext";
import { apiFetch } from "../lib/api";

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

  const addPaymentProvider = useCallback(async (data: PaymentProvider) => {
    await apiFetch("/payment-provider/seller-payment-account", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }, []);

  return (
    <PaymentProviderContext.Provider
      value={{ active, handleActive, addPaymentProvider }}
    >
      {children}
    </PaymentProviderContext.Provider>
  );
}
