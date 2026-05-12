import { type ColumnDef } from "@tanstack/react-table";
import type { Product } from "../../../contexts/ProductsContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Button } from "../../../components/ui/button";
import {
  ArrowUpDown,
  BoxesIcon,
  DollarSignIcon,
  FileTextIcon,
  MoreHorizontalIcon,
  PackageIcon,
  WeightIcon,
} from "lucide-react";
import DeleteProductWrapper from "./components/delete-product/DeleteProductWrapper";
import { Link } from "react-router-dom";
import UpdateProductWrapper from "./components/update-product/UpdateProductWrapper";

export const productsColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: () => (
      <div className="flex items-center text-left">
        <PackageIcon className="h-4 w-4 text-gray-400 mr-2" />
        Name
      </div>
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return (
        <div className="text-left font-medium">
          <Link
            to={`${row.original.id}`}
            className="flex items-center gap-2 hover:underline text-primary"
          >
            {name}
          </Link>
        </div>
      );
    },
  },
  {
    accessorKey: "description",
    header: () => {
      return (
        <div className="flex items-center text-left">
          <FileTextIcon className="h-4 w-4 text-gray-400 mr-2" />
          Description
        </div>
      );
    },
    cell: ({ row }) => {
      const description = row.getValue("description") as string;
      return <div className="text-left">{description}</div>;
    },
  },
  {
    accessorKey: "stock",
    header: ({ column }) => {
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            <BoxesIcon className="h-4 w-4 text-gray-400" />
            Stock
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const stock = parseFloat(row.getValue("stock"));
      return <div className="text-right">{stock}</div>;
    },
  },
  {
    accessorKey: "soldCount",
    header: ({ column }) => {
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            <BoxesIcon className="h-4 w-4 text-gray-400" />
            Sold count
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const soldCount = parseFloat(row.getValue("soldCount"));
      return <div className="text-right">{soldCount}</div>;
    },
  },
  {
    accessorKey: "weight",
    header: ({ column }) => {
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            <WeightIcon className="h-4 w-4 text-gray-400" />
            Weight
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const weight = parseFloat(row.getValue("weight"));
      return <div className="text-right font-medium">{weight}kg</div>;
    },
  },
  {
    accessorKey: "price",
    header: ({ column }) => {
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            <DollarSignIcon className="h-4 w-4 text-gray-400" />
            Price
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(price);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontalIcon className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(product.id)}
            >
              Copy product ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <UpdateProductWrapper
                productId={row.original.id}
                defaultValues={row.original}
              />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <DeleteProductWrapper productId={row.original.id} />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
