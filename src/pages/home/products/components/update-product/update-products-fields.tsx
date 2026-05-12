import {
  DollarSignIcon,
  FileTextIcon,
  PackageIcon,
  WeightIcon,
} from "lucide-react";

type FieldType = "input" | "number" | "file";

type Field = {
  name: string;
  label: string;
  icon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  type: FieldType;
};

export const update_products_fields: Field[] = [
  {
    name: "name",
    label: "Name",
    inputProps: {
      type: "text",
      placeholder: "Keyboard Tomate",
    },
    icon: (
      <PackageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    type: "input",
  },
  {
    name: "description",
    label: "Description",
    inputProps: {
      type: "text",
      placeholder: "The best keyboard on the market",
    },
    icon: (
      <FileTextIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    type: "input",
  },
  {
    name: "price",
    label: "Price",
    inputProps: {
      type: "number",
      placeholder: "120,23",
    },
    icon: (
      <DollarSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    type: "number",
  },
  {
    name: "weight",
    label: "Weight",
    inputProps: {
      type: "number",
      placeholder: "120kg",
    },
    icon: (
      <WeightIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    type: "number",
  },
  {
    name: "stock",
    label: "Stock",
    inputProps: {
      type: "number",
      placeholder: "100",
    },
    icon: (
      <FileTextIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
    ),
    type: "number",
  },
  {
    name: "file",
    label: "Photo",
    inputProps: {
      type: "file",
    },
    type: "file",
  },
];
