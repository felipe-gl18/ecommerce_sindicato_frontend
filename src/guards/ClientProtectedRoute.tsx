// guards/ClientProtectedRoute.tsx

import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Spinner } from "../components/ui/spinner";

type Props = {
  children: React.ReactNode;
};

export function ClientProtectedRoute({ children }: Props) {
  const { user, refreshUser, loading } = useAuth();

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  if (!user && loading)
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    );

  if (!user && !loading) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
}
