import { EditIcon } from "lucide-react";
import { useModal } from "../../../../../contexts/ModalContext";
import { Button } from "../../../../../components/ui/button";

export default function UpdateProductWrapper({
  productId,
  options,
  defaultValues,
}: {
  productId: string;
  options?: {
    onSuccess?: () => void;
  };
  defaultValues: {
    name: string;
    description: string;
    stock: number;
    price: number;
  };
}) {
  const { openModal } = useModal();

  return (
    <Button
      className="flex justify-center items-center gap-2 cursor-pointer p-2 hover:bg-gray-200 rounded-md w-full"
      variant="outline"
      onClick={() => {
        openModal("updateProduct", options, { productId, defaultValues });
      }}
    >
      <EditIcon />
      Update
    </Button>
  );
}
