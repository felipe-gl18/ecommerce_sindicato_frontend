import { AtSignIcon, LockIcon } from "lucide-react";

type FieldType = "input" | "password";

type Field = {
  name: string;
  label: string;
  icon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  type: FieldType;
};

export const login_fields: Field[] = [
  {
    name: "email",
    label: "Email",
    icon: (
      <AtSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "email",
      placeholder: "email@example.com",
    },
    type: "input",
  },
  {
    name: "password",
    label: "Password",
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
