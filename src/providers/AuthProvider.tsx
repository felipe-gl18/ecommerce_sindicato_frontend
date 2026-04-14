import { useCallback, useState } from "react";
import {
  AuthContext,
  type LoginData,
  type RegisterData,
  type User,
} from "../contexts/AuthContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshUser = useCallback(async () => {
    try {
      const response = await apiFetch<User>("/auth/me");
      setUser(response);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (data: LoginData) => {
    await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
    toast.success("User logged in!");
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const response = await apiFetch<{
      invoiceUrl: string;
      isSelling: boolean;
    }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    window.open(response.invoiceUrl, "_blank");
    return response;
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, refreshUser, login, register, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
