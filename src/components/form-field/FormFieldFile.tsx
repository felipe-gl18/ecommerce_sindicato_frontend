import { Input } from "../ui/input";

type FormFieldFileProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  field: any;
};

export default function FormFieldFile({ field }: FormFieldFileProps) {
  return (
    <Input
      type="file"
      onChange={(e) => {
        const file = e.target.files?.[0];
        field.onChange(file);
      }}
    />
  );
}
