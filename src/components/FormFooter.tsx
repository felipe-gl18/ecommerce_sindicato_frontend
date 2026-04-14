import { Button } from "./ui/button";
import { Field } from "./ui/field";

export type FormFooterProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  name: string;
  disabled: boolean;
};

export default function FormFooter({ form, name, disabled }: FormFooterProps) {
  return (
    <Field orientation="horizontal" className="w-full flex justify-end">
      <Button type="button" variant="outline" onClick={() => form.reset()}>
        Reset
      </Button>
      <Button disabled={disabled} variant="default" type="submit" form={name}>
        {disabled ? "Submitting..." : "Submit"}
      </Button>
    </Field>
  );
}
