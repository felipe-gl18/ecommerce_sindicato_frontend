import { createContext, useContext } from "react";

export type PaymentProvider = {
  provider: "ASAASTransfer";
  apiKey: string;
};

type PaymentProviderContext = {
  active: boolean;
  handleActive: () => Promise<void>;
  addPaymentProvider: (
    data: PaymentProvider,
    options?: {
      onSuccess?: () => void;
    },
  ) => Promise<void>;
};

export const PaymentProviderContext = createContext<PaymentProviderContext>({
  active: false,
  handleActive: async () => {},
  addPaymentProvider: async () => {},
});

export const usePaymentProvider = () => useContext(PaymentProviderContext);
