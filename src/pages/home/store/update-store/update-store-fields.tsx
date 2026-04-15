import {
  AtSignIcon,
  IdCardIcon,
  MapPinIcon,
  StoreIcon,
  UserIcon,
} from "lucide-react";
import { formatCep, formatCpfCnpj } from "../../../auth/utils/formatCpfCnpj";

type FieldType = "input";

type Field = {
  name: string;
  label: string;
  icon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  transform?: (value: string) => string;
  type: FieldType;
};

export const update_store_fields: Field[] = [
  {
    name: "username",
    label: "Username",
    inputProps: {
      placeholder: "John Doe",
      autoComplete: "on",
    },
    icon: (
      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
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
  },
];
