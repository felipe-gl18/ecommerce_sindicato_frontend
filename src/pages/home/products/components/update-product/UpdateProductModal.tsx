import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../../components/ui/dialog";
import UpdateProductForm from "./UpdateProductForm";

export default function UpdateProductModal({
  onClose,
  options,
  data,
}: {
  onClose: () => void;
  data: {
    productId: string;
    defaultValues: {
      name: string;
      description: string;
      stock: number;
      price: number;
    };
  };
  options?: {
    onSuccess?: (param?: string) => void;
  };
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="space-y-2">
            <DialogTitle>Update product</DialogTitle>
            <DialogDescription>
              Please, fullfill the require information below to update a
              product!
            </DialogDescription>
          </div>
        </DialogHeader>
        <UpdateProductForm
          productId={data.productId}
          options={options}
          defaultValues={data.defaultValues}
        />
      </DialogContent>
    </Dialog>
  );
}
