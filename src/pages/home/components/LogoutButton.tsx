import { LogOutIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../contexts/AuthContext";

export default function LogoutButton() {
  const { logout, loading } = useAuth();
  return (
    <Button
      disabled={loading}
      variant="ghost"
      size="sm"
      className=""
      onClick={logout}
    >
      <LogOutIcon />
      {loading ? "Logging out..." : "Logout"}
    </Button>
  );
}
