import type { ColumnDef } from "@tanstack/react-table";
import type { Client } from "../../../contexts/ClientsContext";
import { ArrowUpDown, DollarSignIcon, MailIcon, UserIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";

export const clientsColumns: ColumnDef<Client>[] = [
  {
    accessorKey: "name",
    header: () => (
      <div className="flex items-center text-left">
        <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
        Client
      </div>
    ),
    cell: ({ row }) => {
      const client = row.original.name as string;
      return <div className="text-left font-medium">{client}</div>;
    },
  },
  {
    accessorKey: "email",
    header: () => (
      <div className="flex items-center text-left">
        <MailIcon className="h-4 w-4 text-gray-400 mr-2" />
        Email
      </div>
    ),
    cell: ({ row }) => {
      const email = row.original.email as string;
      return <div className="text-left font-medium">{email}</div>;
    },
  },
  {
    accessorKey: "total",
    header: ({ column }) => {
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            <DollarSignIcon className="h-4 w-4 text-gray-400" />
            Total spent
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const price = row.original.buyerOrders.reduce(
        (acc, order) => acc + order.total,
        0,
      );
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(price);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];
