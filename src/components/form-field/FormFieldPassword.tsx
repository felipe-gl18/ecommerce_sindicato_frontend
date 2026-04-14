import type { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Input } from "../ui/input";
import { useState } from "react";
import { EyeClosedIcon, EyeIcon } from "lucide-react";

type FormFieldPasswordProps = {
  invalid?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any;
  field: ControllerRenderProps<FieldValues, string>;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
};

export default function FormFieldPassword({
  invalid,
  icon,
  transform,
  field,
  inputProps,
}: FormFieldPasswordProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      {icon}
      <Input
        {...field}
        {...inputProps}
        value={field.value || ""}
        type={showPassword ? "text" : "password"}
        onChange={(e) => {
          const value = transform ? transform(e.target.value) : e.target.value;
          field.onChange(value);
        }}
        aria-invalid={invalid}
        className="pl-10"
      />
      <div
        onClick={() => setShowPassword((prev) => !prev)}
        className="cursor-pointer"
      >
        {showPassword ? (
          <EyeIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
        ) : (
          <EyeClosedIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
        )}
      </div>
    </div>
  );
}
