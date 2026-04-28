import { LogOutIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../contexts/AuthContext";

export default function LogoutButton() {
  const { logout } = useAuth();
  return (
    <Button variant="ghost" size="sm" className="" onClick={logout}>
      <LogOutIcon />
      Logout
    </Button>
  );
}
