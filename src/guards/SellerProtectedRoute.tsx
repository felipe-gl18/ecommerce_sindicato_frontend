// guards/SellerProtectedRoute.tsx

import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Spinner } from "../components/ui/spinner";

type Props = {
  children: React.ReactNode;
};

export function SellerProtectedRoute({ children }: Props) {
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

  // authenticated but not seller
  if (user && !user.isSelling) {
    return <Navigate to={`/store/pitonic-store`} replace />;
  }

  return children;
}
