import { Banknote } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { useModal } from "../../../../contexts/ModalContext";

export default function PaymentProviderWrapper() {
  const { openModal } = useModal();
  return (
    <Button variant="default" onClick={() => openModal("paymentProvider")}>
      <Banknote /> Payment provider
    </Button>
  );
}
