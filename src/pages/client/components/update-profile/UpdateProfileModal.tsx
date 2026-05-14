import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import UpdateStoreForm from "./UpdateProfileForm";

export default function UpdateProfileModal({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="space-y-2">
            <DialogTitle>Update profile</DialogTitle>
            <DialogDescription>
              Please, fullfill the require information below to update your
              profile!
            </DialogDescription>
          </div>
        </DialogHeader>
        <UpdateStoreForm />
      </DialogContent>
    </Dialog>
  );
}
