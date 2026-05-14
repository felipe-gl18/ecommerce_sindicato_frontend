import type { ModalType } from "../contexts/ModalContext";
import UpdateProfileModal from "../pages/client/components/update-profile/UpdateProfileModal";
import AddProductModal from "../pages/home/products/components/add-product/AddProductModal";
import UpdateProductModal from "../pages/home/products/components/update-product/UpdateProductModal";
import UpdateStoreModal from "../pages/home/store/update-store/UpdateStoreModal";
import PaymentProviderModal from "./PaymentProviderModal";

export default function ModalRenderer({
  modal,
  closeModal,
}: {
  modal: {
    type: ModalType;
    options?: {
      onSuccess?: (param?: string) => void;
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any;
  };
  closeModal: () => void;
}) {
  switch (modal.type) {
    case "paymentProvider":
      return (
        <PaymentProviderModal onClose={closeModal} options={modal.options} />
      );

    case "addProduct":
      return <AddProductModal onClose={closeModal} options={modal.options} />;

    case "updateProduct":
      return (
        <UpdateProductModal
          onClose={closeModal}
          options={modal.options}
          data={modal.data}
        />
      );

    case "updateStore":
      return <UpdateStoreModal onClose={closeModal} />;

    case "updateProfile":
      return <UpdateProfileModal onClose={closeModal} />;

    default:
      return null;
  }
}
