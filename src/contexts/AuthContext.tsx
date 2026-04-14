import { createContext, useContext } from "react";

export type User = {
  username: string;
  email: string;
  isSelling: boolean;
  storeName: string;
  storeSlug: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export type RegisterData = {
  username: string;
  email: string;
  cpfCnpj: string;
  postalCode: string;
  password: string;
  isSelling: boolean;
  storeName?: string | undefined;
  billingType?: "PIX" | "CREDIT_CARD" | undefined;
};

type AuthContextType = {
  user: User | null;
  refreshUser: () => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<{
    invoiceUrl: string;
    isSelling: boolean;
  }>;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  refreshUser: async () => {},
  login: async () => {},
  register: async () => {
    return {
      invoiceUrl: "",
      isSelling: false,
    };
  },
  loading: true,
});

export const useAuth = () => useContext(AuthContext);
