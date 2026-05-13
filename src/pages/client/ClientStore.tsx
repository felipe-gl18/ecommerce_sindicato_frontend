import { useEffect } from "react";
import { useStore } from "../../contexts/StoreContext";
import { useAuth } from "../../contexts/AuthContext";
import { useLocation } from "react-router-dom";
import Banner from "./components/Banner";
import { Products } from "./components/Products";

export default function ClientStore() {
  const location = useLocation();
  const currentPath = location.pathname.split("/")[2];

  const { user } = useAuth();
  const { refreshStore, refreshProducts } = useStore();

  useEffect(() => {
    if (!user) return;
    refreshStore(currentPath);
  }, [user, refreshStore, currentPath]);

  useEffect(() => {
    refreshProducts(currentPath);
  }, [refreshProducts, currentPath]);

  return (
    <div>
      <Banner />
      <Products />
    </div>
  );
}
