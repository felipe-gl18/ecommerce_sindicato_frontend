import type { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Checkbox } from "../ui/checkbox";

type FormFieldCheckboxProps = {
  field: ControllerRenderProps<FieldValues, string>;
};

export default function FormFieldCheckbox({ field }: FormFieldCheckboxProps) {
  return (
    <div className="w-12">
      <Checkbox
        name={field.name}
        checked={field.value}
        onCheckedChange={field.onChange}
      />
    </div>
  );
}
