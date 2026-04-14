import { Controller } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";

type FormFieldProps = {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: any;
  label: string;
  icon: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
  interactionElement?: React.ReactNode;
};

export default function FormField({
  name,
  control,
  label,
  icon,
  inputProps,
  transform,
  interactionElement,
}: FormFieldProps) {
  return (
    <FieldGroup>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>{label}</FieldLabel>
            <div className="relative">
              {icon}
              <Input
                {...field}
                {...inputProps}
                value={field.value || ""}
                onChange={(e) => {
                  const value = transform
                    ? transform(e.target.value)
                    : e.target.value;

                  field.onChange(value);
                }}
                aria-invalid={fieldState.invalid}
                className="pl-10"
              />
              {interactionElement && interactionElement}
            </div>
            {fieldState.invalid && (
              <FieldError
                className="text-left w-full"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />
    </FieldGroup>
  );
}
