import { BadgeQuestionMarkIcon } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import { Button } from "./ui/button";
import { useModal } from "../contexts/ModalContext";

export default function PaymentProviderNotFound() {
  const { openModal } = useModal();
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BadgeQuestionMarkIcon />
        </EmptyMedia>
        <EmptyTitle>Payment provider not found</EmptyTitle>
        <EmptyDescription>
          We haven't found any payment providers. To access this feature, please
          add a payment provider.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => openModal("paymentProvider")}>
          Add payment provider
        </Button>
      </EmptyContent>
    </Empty>
  );
}
