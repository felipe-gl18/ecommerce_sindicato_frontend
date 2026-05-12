import { useEffect } from "react";
import { DataTable } from "../../../../components/DataTable";
import { clientsColumns } from "../columns";
import { useClients } from "../../../../contexts/ClientsContext";
import ClientsNotFound from "./ClientsNotFound";

export default function Clients() {
  const { clients, refreshClients, isLoading } = useClients();

  useEffect(() => {
    refreshClients();
  }, [refreshClients]);

  if (isLoading) return <div>Loading...</div>;
  if (clients.length == 0) return <ClientsNotFound />;

  return (
    <div className="w-full h-full flex justify-center  container py-10 px-6">
      <DataTable columns={clientsColumns} data={clients} />
    </div>
  );
}
