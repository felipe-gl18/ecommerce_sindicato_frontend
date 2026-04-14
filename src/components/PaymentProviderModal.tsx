import PaymentProviderForm from "./PaymentProviderForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

export default function PaymentProviderModal({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="space-y-2">
            <DialogTitle>Payment provider</DialogTitle>
            <DialogDescription>
              To continue, you need to setup your payment provider
            </DialogDescription>
          </div>
        </DialogHeader>
        <PaymentProviderForm />
      </DialogContent>
    </Dialog>
  );
}
