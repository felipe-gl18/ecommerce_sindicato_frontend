import type { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Input } from "../ui/input";

type FormFieldInputProps = {
  invalid?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any;
  field: ControllerRenderProps<FieldValues, string>;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
};

export default function FormFieldInput({
  invalid,
  icon,
  transform,
  field,
  inputProps,
}: FormFieldInputProps) {
  return (
    <div className="relative">
      {icon}
      <Input
        {...field}
        {...inputProps}
        value={field.value || ""}
        onChange={(e) => {
          const value = transform ? transform(e.target.value) : e.target.value;
          field.onChange(value);
        }}
        aria-invalid={invalid}
        className="pl-10"
      />
    </div>
  );
}
