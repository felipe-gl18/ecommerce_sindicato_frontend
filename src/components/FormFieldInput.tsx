import type { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Input } from "./ui/input";

type FormFieldInputProps = {
  field: ControllerRenderProps<FieldValues, string>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fieldState: any;
  icon: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
};

export default function FormFieldInput({
  invalid,
  transform,
  field,
  inputProps,
}: FormFieldInputProps) {
  return (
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
  );
}
