import { Banknote } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { useModal } from "../../../../contexts/ModalContext";

export default function PaymentProviderWrapper({
  options,
}: {
  options?: {
    onSuccess?: (param?: string) => void;
  };
}) {
  const { openModal } = useModal();
  return (
    <Button
      variant="default"
      onClick={() => openModal("paymentProvider", options)}
    >
      <Banknote /> Payment provider
    </Button>
  );
}
