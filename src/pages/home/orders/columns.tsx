import type { ColumnDef } from "@tanstack/react-table";
import type { Order } from "../../../contexts/OrdersContext";
import {
  ArrowUpDown,
  BadgeCheck,
  BoxIcon,
  CalendarIcon,
  DollarSignIcon,
  MailIcon,
  UserIcon,
  WeightIcon,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Link } from "react-router-dom";

export const ordersColumns: ColumnDef<Order>[] = [
  {
    accessorKey: "name",
    header: () => (
      <div className="flex items-center text-left">
        <BoxIcon className="h-4 w-4 text-gray-400 mr-2" />
        Order
      </div>
    ),
    cell: ({ row }) => {
      const order = row.original.name as string;
      return (
        <div className="text-left font-medium">
          <Link
            to={`${row.original.id}`}
            className="flex items-center gap-2 hover:underline text-primary"
          >
            {order}
          </Link>
        </div>
      );
    },
  },
  {
    accessorKey: "buyer",
    header: () => (
      <div className="flex items-center text-left">
        <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
        Buyer
      </div>
    ),
    cell: ({ row }) => {
      const buyer = row.original.buyer.username as string;
      return <div className="text-left font-medium">{buyer}</div>;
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
      const email = row.original.buyer.email as string;
      return <div className="text-left font-medium">{email}</div>;
    },
  },
  {
    accessorKey: "status",
    header: () => (
      <div className="flex items-center text-left">
        <BadgeCheck className="h-4 w-4 text-gray-400 mr-2" />
        Status
      </div>
    ),
    cell: ({ row }) => {
      const name = row.getValue("status") as string;
      return <div className="text-left font-medium">{name}</div>;
    },
  },
  {
    accessorKey: "createdAt",
    header: () => (
      <div className="flex items-center text-left">
        <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
        Created at
      </div>
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt") as string);
      return (
        <div className="text-left font-medium">{date.toLocaleString()}</div>
      );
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
            Total
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("total"));
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(price);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];
