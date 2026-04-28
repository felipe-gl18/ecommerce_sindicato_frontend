import { LockIcon } from "lucide-react";

type FieldType = "password";

type Field = {
  name: string;
  label: string;
  icon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  type: FieldType;
};

export const recover_password_fields: Field[] = [
  {
    name: "password",
    label: "New password",
    icon: (
      <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "password",
      placeholder: "********",
    },
    type: "password",
  },
  {
    name: "confirmPassword",
    label: "Confirm password",
    icon: (
      <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "password",
      placeholder: "********",
    },
    type: "password",
  },
];
