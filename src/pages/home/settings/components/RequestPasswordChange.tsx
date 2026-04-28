import { LockIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../../components/ui/alert-dialog";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RequestPasswordChange() {
  const navigate = useNavigate();
  const { requestPasswordChange, loading, logout } = useAuth();

  const handleRequestPasswordChange = async () => {
    await requestPasswordChange();
    await logout();
    navigate("/auth/login");
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className="p-2" disabled={loading}>
          <LockIcon />
          {loading ? "Sending email..." : "Change password"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-primary/10 text-primary">
            <LockIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Request password change?</AlertDialogTitle>
          <AlertDialogDescription>
            This action will sign you out of our website. And send you a link at
            your email so you can change the password!
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="default" variant="outline">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleRequestPasswordChange}
            size="default"
            variant="default"
          >
            Request
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
