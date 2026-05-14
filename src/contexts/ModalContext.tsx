import { createContext, useContext } from "react";

export type ModalType =
  | "paymentProvider"
  | "deleteProduct"
  | "updateProduct"
  | "addProduct"
  | "updateStore"
  | "updateProfile"
  | null;

type modalContextType = {
  openModal: (
    type: ModalType,
    options?: {
      onSuccess?: (param?: string) => void;
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any,
  ) => void;
  closeModal: () => void;
};

export const ModalContext = createContext<modalContextType>({
  openModal: () => {},
  closeModal: () => {},
});

export const useModal = () => useContext(ModalContext);
