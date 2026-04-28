import { createContext, useContext } from "react";

export type User = {
  username: string;
  email: string;
  isSelling: boolean;
  storeName: string;
  storeSlug: string;
  postalCode: string;
  cpfCnpj: string;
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

export type UpdateData = {
  username: string;
  email: string;
  cpfCnpj: string;
  postalCode: string;
  storeName?: string | undefined;
};

type AuthContextType = {
  user: User | null;
  refreshUser: () => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<{
    invoiceUrl: string;
    isSelling: boolean;
  }>;
  update: (data: UpdateData) => Promise<void>;
  requestPasswordChange: (email?: string) => Promise<void>;
  recoverPassword: (token: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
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
  update: async () => {},
  requestPasswordChange: async () => {},
  recoverPassword: async () => {},
  logout: async () => {},
  deleteAccount: async () => {},
  loading: true,
});

export const useAuth = () => useContext(AuthContext);
