import { useEffect } from "react";
import { DataTable } from "../../../../components/DataTable";
import { clientsColumns } from "../columns";
import { useClients } from "../../../../contexts/ClientsContext";

export default function Clients() {
  const { clients, refreshClients, isLoading } = useClients();

  useEffect(() => {
    refreshClients();
  }, [refreshClients]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="w-full flex justify-center  container py-10 px-6">
      <DataTable columns={clientsColumns} data={clients} />
    </div>
  );
}
