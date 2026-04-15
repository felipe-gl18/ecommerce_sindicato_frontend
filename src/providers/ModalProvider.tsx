import { useState } from "react";
import { ModalContext, type ModalType } from "../contexts/ModalContext";
import ModalRenderer from "../components/ModalRenderer";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modal, setModal] = useState<{
    type: ModalType;
    options?: {
      onSuccess?: (param?: string) => void;
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any;
  }>({ type: null });

  const openModal = (
    type: ModalType,
    options?: {
      onSuccess?: () => void;
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any,
  ) => {
    setModal({ type, options, data });
  };

  const closeModal = () => {
    setModal({ type: null });
  };

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <ModalRenderer modal={modal} closeModal={closeModal} />
    </ModalContext.Provider>
  );
}
