import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useProducts } from "../../../../../contexts/ProductsContext";
import { add_products_fields } from "./add-products-fields";
import FormFieldRenderer from "../../../../../components/form-field/FormFieldRenderer";
import FormFooter from "../../../../../components/FormFooter";
import { useModal } from "../../../../../contexts/ModalContext";
import { toast } from "sonner";

const addProductFormSchema = z.object({
  name: z
    .string()
    .min(12, "Name must be at least 12 characters")
    .max(36, "Name must be at most 36 characters"),
  description: z
    .string()
    .min(12, "Description must be at least 12 characters")
    .max(36, "Description must be at most 36 characters"),
  stock: z.number().min(1, "Stock must be at least 1"),
  price: z.number().min(1, "Price must be at least 1"),
  weight: z.number().min(1, "Weight must be at least 1kg"),
  file: z.any().optional(),
});

export default function AddProductForm({
  options,
}: {
  options?: {
    onSuccess?: () => void;
  };
}) {
  const { openModal, closeModal } = useModal();
  const { addProduct } = useProducts();

  const form = useForm<z.infer<typeof addProductFormSchema>>({
    resolver: zodResolver(addProductFormSchema),
    defaultValues: {
      name: "",
      description: "",
      stock: 100,
      price: 10,
      weight: 1,
      file: undefined,
    },
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof addProductFormSchema>) {
    const { file, ...rest } = data;
    try {
      await addProduct(rest, file, options);
      closeModal();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
        if (error.message === "Payment account not connected")
          openModal("paymentProvider");
      }
    }
  }

  return (
    <form
      id="form-add-product"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      {add_products_fields.map((field) => (
        <FormFieldRenderer
          fieldData={field}
          control={form.control}
          key={field.name}
        />
      ))}
      <FormFooter
        form={form}
        disabled={formState.isSubmitting}
        name="form-add-product"
      />
    </form>
  );
}
