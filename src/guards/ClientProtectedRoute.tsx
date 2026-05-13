// guards/ClientProtectedRoute.tsx

import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

type Props = {
  children: React.ReactNode;
};

export function ClientProtectedRoute({ children }: Props) {
  const { user, refreshUser, loading } = useAuth();

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
}
