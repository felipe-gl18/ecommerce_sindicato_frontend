import type { ModalType } from "../contexts/ModalContext";
import AddProductModal from "../pages/home/products/components/add-product/AddProductModal";
import UpdateProductModal from "../pages/home/products/components/update-product/UpdateProductModal";
import PaymentProviderModal from "./PaymentProviderModal";

export default function ModalRenderer({
  modal,
  closeModal,
}: {
  modal: {
    type: ModalType;
    options?: {
      onSuccess?: () => void;
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any;
  };
  closeModal: () => void;
}) {
  switch (modal.type) {
    case "paymentProvider":
      return <PaymentProviderModal onClose={closeModal} />;

    case "addProduct":
      return <AddProductModal onClose={closeModal} />;

    case "updateProduct":
      return (
        <UpdateProductModal
          onClose={closeModal}
          options={modal.options}
          data={modal.data}
        />
      );

    default:
      return null;
  }
}
