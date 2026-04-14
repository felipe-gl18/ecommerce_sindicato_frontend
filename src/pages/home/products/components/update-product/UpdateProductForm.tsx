import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useProducts } from "../../../../../contexts/ProductsContext";
import { update_products_fields } from "./update-products-fields";
import FormFieldRenderer from "../../../../../components/form-field/FormFieldRenderer";
import FormFooter from "../../../../../components/FormFooter";
import { useModal } from "../../../../../contexts/ModalContext";

const updateProductFormSchema = z.object({
  name: z
    .string()
    .min(12, "Name must be at least 12 characters")
    .max(36, "Name must be at most 36 characters"),
  description: z
    .string()
    .min(12, "Description must be at least 12 characters")
    .max(36, "Description must be at most 36 characters"),
  stock: z.number().min(1, "Stock must be at least 1"),
  price: z.number().min(1, "Price must be at leat 1"),
  file: z.any().optional(),
});

export default function UpdateProductForm({
  productId,
  options,
  defaultValues,
}: {
  productId: string;
  options?: {
    onSuccess?: () => void;
  };
  defaultValues: {
    name: string;
    description: string;
    stock: number;
    price: number;
  };
}) {
  const { openModal, closeModal } = useModal();
  const { updateProduct } = useProducts();

  const form = useForm<z.infer<typeof updateProductFormSchema>>({
    resolver: zodResolver(updateProductFormSchema),
    defaultValues,
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof updateProductFormSchema>) {
    const { file, ...rest } = data;
    try {
      await updateProduct(rest, file, productId, options);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Payment account not connected") {
          openModal("paymentProvider");
        }
      }
    } finally {
      closeModal();
    }
  }

  return (
    <form
      id="form-update-product"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      {update_products_fields.map((field) => (
        <FormFieldRenderer
          fieldData={field}
          control={form.control}
          key={field.name}
        />
      ))}
      <FormFooter
        form={form}
        disabled={formState.isSubmitting}
        name="form-update-product"
      />
    </form>
  );
}
