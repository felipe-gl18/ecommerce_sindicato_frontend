import { useCallback, useState } from "react";
import {
  AuthContext,
  type LoginData,
  type RegisterData,
  type UpdateData,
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

  const update = useCallback(async (data: UpdateData) => {
    await apiFetch("/auth/update", {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await apiFetch("/auth/logout", {
        method: "POST",
      });
      toast.success(`Logged out successfully!`);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteAccount = useCallback(async () => {
    setLoading(true);
    try {
      await apiFetch("/auth/delete", {
        method: "DELETE",
      });
      toast.success(`Account deleted successfully!`);
    } finally {
      setLoading(false);
    }
  }, []);

  const requestPasswordChange = useCallback(
    async (email?: string) => {
      setLoading(true);
      try {
        await apiFetch("/auth/send-password-recovery-email", {
          method: "PUT",
          body: JSON.stringify({ email: email || user?.email }),
        });
        toast.success(`Email sent to ${email || user?.email}`);
      } finally {
        setLoading(false);
      }
    },
    [user?.email],
  );

  const recoverPassword = useCallback(
    async (token: string, password: string) => {
      setLoading(true);
      try {
        await apiFetch("/auth/recover-password", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          method: "PUT",
          body: JSON.stringify({ password }),
        });
        toast.success(`Password changed successfully!`);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        refreshUser,
        login,
        register,
        update,
        loading,
        requestPasswordChange,
        recoverPassword,
        logout,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
