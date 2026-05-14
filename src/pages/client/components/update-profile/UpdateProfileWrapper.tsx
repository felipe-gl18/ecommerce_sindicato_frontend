import { EditIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { useModal } from "../../../../contexts/ModalContext";

export default function UpdateProfileWrapper() {
  const { openModal } = useModal();
  return (
    <Button
      className="absolute w-8 flex justify-center items-center cursor-pointer bg-white hover:bg-gray-200 rounded-md -right-4 -translate-y-1/2 "
      variant="outline"
      onClick={() => openModal("updateProfile")}
    >
      <EditIcon />
    </Button>
  );
}
