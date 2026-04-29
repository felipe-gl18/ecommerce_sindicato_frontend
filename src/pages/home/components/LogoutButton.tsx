import { LogOutIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();
  const { logout, loading } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login");
  };

  return (
    <Button
      disabled={loading}
      variant="ghost"
      size="sm"
      className=""
      onClick={handleLogout}
    >
      <LogOutIcon />
      {loading ? "Logging out..." : "Logout"}
    </Button>
  );
}
