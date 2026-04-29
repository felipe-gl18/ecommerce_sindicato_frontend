import { useCallback, useState } from "react";
import { ClientsContext, type Client } from "../contexts/ClientsContext";
import { apiFetch } from "../lib/api";
import { toast } from "sonner";

export default function ClientsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshClients = useCallback(async () => {
    try {
      const response = await apiFetch<Client[]>(`/users/clients`, {}, (error) =>
        toast.error(error.message),
      );
      setClients(
        response.map((item) => {
          return { ...item, name: item.username };
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <ClientsContext.Provider
      value={{ clients, selectedClient, isLoading, setClients, refreshClients }}
    >
      {children}
    </ClientsContext.Provider>
  );
}
