import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../../components/ui/dialog";
import AddProductForm from "./AddProductForm";

export default function AddProductModal({
  onClose,
  options,
}: {
  onClose: () => void;
  options?: {
    onSuccess?: (param?: string) => void;
  };
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="space-y-2">
            <DialogTitle>Create product</DialogTitle>
            <DialogDescription>
              Please, fullfill the require information below to create a new
              product!
            </DialogDescription>
          </div>
        </DialogHeader>
        <AddProductForm options={options} />
      </DialogContent>
    </Dialog>
  );
}
