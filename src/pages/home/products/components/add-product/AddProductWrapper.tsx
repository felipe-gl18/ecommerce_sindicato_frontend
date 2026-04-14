import { PlusIcon } from "lucide-react";
import { useModal } from "../../../../../contexts/ModalContext";
import { Button } from "../../../../../components/ui/button";

export default function AddProductButton({
  size,
}: {
  size:
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg"
    | null
    | undefined;
}) {
  const { openModal } = useModal();

  return (
    <Button
      variant="outline"
      size={size}
      onClick={() => openModal("addProduct")}
    >
      <PlusIcon />
    </Button>
  );
}
