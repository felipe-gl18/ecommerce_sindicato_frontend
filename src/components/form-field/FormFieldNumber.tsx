import type { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Input } from "../ui/input";

type FormFieldNumberProps = {
  invalid?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any;
  field: ControllerRenderProps<FieldValues, string>;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
};

export default function FormFieldNumber({
  invalid,
  icon,
  field,
  inputProps,
}: FormFieldNumberProps) {
  return (
    <div className="relative">
      {icon}
      <Input
        {...field}
        {...inputProps}
        value={field.value || ""}
        aria-invalid={invalid}
        className="pl-10"
        type="number"
        onChange={(e) => field.onChange(e.target.valueAsNumber)}
      />
    </div>
  );
}
