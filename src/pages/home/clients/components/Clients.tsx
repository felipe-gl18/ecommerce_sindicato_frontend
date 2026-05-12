import { useEffect } from "react";
import { DataTable } from "../../../../components/DataTable";
import { clientsColumns } from "../columns";
import { useClients } from "../../../../contexts/ClientsContext";
import ClientsNotFound from "./ClientsNotFound";
import { useAuth } from "../../../../contexts/AuthContext";
import { Spinner } from "../../../../components/ui/spinner";

export default function Clients() {
  const { user } = useAuth();
  const { clients, refreshClients, isLoading } = useClients();

  useEffect(() => {
    if (!user?.storeSlug) return;

    refreshClients();
  }, [user?.storeSlug, refreshClients]);

  if (isLoading)
    return (
      <div className="w-full flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  if (clients && clients.length == 0) return <ClientsNotFound />;

  return (
    <div className="w-full h-full flex justify-center  container py-10 px-6">
      <DataTable columns={clientsColumns} data={clients ?? []} />
    </div>
  );
}
