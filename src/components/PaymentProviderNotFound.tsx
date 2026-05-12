import { BadgeQuestionMarkIcon } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import PaymentProviderWrapper from "../pages/home/settings/components/PaymentProviderWrapper";
import { useNavigate } from "react-router-dom";

export default function PaymentProviderNotFound() {
  const navigate = useNavigate();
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
        <PaymentProviderWrapper
          options={{ onSuccess: () => navigate("/home") }}
        />
      </EmptyContent>
    </Empty>
  );
}
