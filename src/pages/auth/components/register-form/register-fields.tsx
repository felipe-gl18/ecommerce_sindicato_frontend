import {
  AtSignIcon,
  IdCardIcon,
  LockIcon,
  MapPinIcon,
  StoreIcon,
  UserIcon,
} from "lucide-react";
import { formatCep, formatCpfCnpj } from "../../utils/formatCpfCnpj";

type FieldType = "input" | "checkbox" | "select" | "password";

type Field = {
  name: string;
  label: string;
  icon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
  type: FieldType;
  condition?: (values: { isSelling: boolean }) => boolean;
};

export const register_fields: Field[] = [
  {
    name: "username",
    label: "Username",
    icon: (
      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      placeholder: "John Doe",
      autoComplete: "on",
    },
    type: "input",
  },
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
    name: "cpfCnpj",
    label: "CPF/CNPJ",
    icon: (
      <IdCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "string",
      placeholder: "000.000.000-00 ou 00.000.000/0000-00",
    },
    transform: (value: string) => {
      const onlyNumbers = value.replace(/\D/g, "");
      const limited = onlyNumbers.slice(0, 14);
      return formatCpfCnpj(limited);
    },
    type: "input",
  },
  {
    name: "postalCode",
    label: "CEP",
    icon: (
      <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "string",
      placeholder: "00000-000",
    },
    transform: (value: string) => {
      const onlyNumbers = value.replace(/\D/g, "");
      const limited = onlyNumbers.slice(0, 8);
      return formatCep(limited);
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
  {
    name: "isSelling",
    label: "Are you selling?",
    type: "checkbox",
  },
  {
    name: "storeName",
    label: "Store name",
    icon: (
      <StoreIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    inputProps: {
      type: "text",
      placeholder: "Sindicato Store",
    },
    type: "input",
    condition: (values: { isSelling: boolean }) => values.isSelling,
  },
  {
    name: "billingType",
    label: "Payment method",
    type: "select",
    condition: (values: { isSelling: boolean }) => values.isSelling,
  },
];
