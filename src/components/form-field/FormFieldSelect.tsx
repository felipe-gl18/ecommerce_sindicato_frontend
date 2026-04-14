import { BanknoteIcon, CreditCardIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import type { ControllerRenderProps, FieldValues } from "react-hook-form";

type FormFieldSelectProps = {
  field: ControllerRenderProps<FieldValues, string>;
  invalid?: boolean;
};

export default function FormFieldSelect({
  field,
  invalid,
}: FormFieldSelectProps) {
  return (
    <Select
      name={field.name}
      value={field.value}
      onValueChange={field.onChange}
    >
      <SelectTrigger id="form-rhf-select-payment-method" aria-invalid={invalid}>
        <SelectValue placeholder="Select" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="PIX" className="flex items-center gap-2">
          <BanknoteIcon className="w-4 h-4" />
          PIX
        </SelectItem>

        <SelectItem value="CREDIT_CARD" className="flex items-center gap-2">
          <CreditCardIcon className="w-4 h-4" />
          CREDIT_CARD
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
