import { Outlet, useLocation } from "react-router-dom";
import TopMessage from "../components/TopMessage";
import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { useStore } from "../../../contexts/StoreContext";

export default function ClientLayout() {
  const location = useLocation();
  const currentPath = location.pathname.split("/")[2];

  const { user } = useAuth();
  const { refreshStore } = useStore();

  useEffect(() => {
    if (!user) return;
    refreshStore(currentPath);
  }, [user, refreshStore, currentPath]);

  return (
    <div>
      <TopMessage />
      <Navbar />
      <Outlet />
    </div>
  );
}
