import { createContext, useContext } from "react";

export type BuyerOrder = { id: string; createdAt: string; total: number };

export type Client = {
  id: string;
  name: string;
  username: string;
  email: string;
  buyerOrders: BuyerOrder[];
};

type ClientsContextType = {
  clients: Client[];
  selectedClient: Client | null;
  isLoading: boolean;
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  refreshClients: () => Promise<void>;
};

export const ClientsContext = createContext<ClientsContextType>({
  clients: [],
  selectedClient: null,
  isLoading: true,
  setClients: () => {},
  refreshClients: async () => {},
});

export const useClients = () => useContext(ClientsContext);
