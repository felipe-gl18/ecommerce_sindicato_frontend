import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import UpdateStoreForm from "./UpdateStoreForm";

export default function UpdateStoreModal({ onClose }: { onClose: () => void }) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="space-y-2">
            <DialogTitle>Update store</DialogTitle>
            <DialogDescription>
              Please, fullfill the require information below to update your
              information!
            </DialogDescription>
          </div>
        </DialogHeader>
        <UpdateStoreForm />
      </DialogContent>
    </Dialog>
  );
}
