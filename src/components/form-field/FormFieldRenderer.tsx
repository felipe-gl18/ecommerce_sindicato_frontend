import { Controller } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import FormFieldInput from "./FormFieldInput";
import FormFieldCheckbox from "./FormFieldCheckbox";
import FormFieldSelect from "./FormFieldSelect";
import FormFieldPassword from "./FormFieldPassword";
import FormFieldNumber from "./FormFieldNumber";
import FormFieldFile from "./FormFieldFile";

export type FormFieldProps = {
  fieldData: {
    name: string;
    label: string;
    icon?: React.ReactNode;
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
    transform?: (value: string) => string;
    type: "input" | "checkbox" | "select" | "password" | "number" | "file";
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control?: any;
};

const fieldComponents = {
  input: FormFieldInput,
  checkbox: FormFieldCheckbox,
  select: FormFieldSelect,
  password: FormFieldPassword,
  number: FormFieldNumber,
  file: FormFieldFile,
};

export default function FormFieldRenderer({
  fieldData,
  control,
}: FormFieldProps) {
  const Component = fieldComponents[fieldData.type];
  return (
    <FieldGroup>
      <Controller
        name={fieldData.name}
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>{fieldData.label}</FieldLabel>
            <Component
              field={field}
              icon={fieldData.icon}
              transform={fieldData.transform}
              inputProps={fieldData.inputProps}
              invalid={fieldState.invalid}
            />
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
