import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { update_store_fields } from "./update-store-fields";
import FormFieldRenderer from "../../../../components/form-field/FormFieldRenderer";
import FormFooter from "../../../../components/FormFooter";
import { useAuth } from "../../../../contexts/AuthContext";
import { formatCep, formatCpfCnpj } from "../../../auth/utils/formatCpfCnpj";
import { toast } from "sonner";
import { useModal } from "../../../../contexts/ModalContext";

const onlyNumbers = (value: string) => value.replace(/\D/g, "");

const updateStoreFormSchema = z.object({
  username: z
    .string()
    .min(6, "Username must be at least 6 characters.")
    .max(12, "Username must be at most 12 characters."),
  email: z
    .email()
    .min(12, "Email must be at least 12 characters.")
    .max(36, "Email must be at most 36 characters."),
  cpfCnpj: z
    .string()
    .transform(onlyNumbers)
    .refine(
      (val) => val.length === 11 || val.length === 14,
      "CPF must have 11 digits or CNPJ 14 digits",
    ),
  postalCode: z
    .string()
    .transform(onlyNumbers)
    .refine((val) => val.length === 8, "CEP must have 8 digits"),
  storeName: z.string().optional(),
});

export default function UpdateStoreForm() {
  const { user, update } = useAuth();
  const { closeModal } = useModal();

  const form = useForm<z.infer<typeof updateStoreFormSchema>>({
    resolver: zodResolver(updateStoreFormSchema),
    defaultValues: user
      ? {
          ...user,
          cpfCnpj: formatCpfCnpj(user.cpfCnpj),
          postalCode: formatCep(user.postalCode),
        }
      : {
          username: "",
          email: "",
          storeName: "",
        },
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof updateStoreFormSchema>) {
    try {
      await update(data);
      toast.success("Store information updated");
      closeModal();
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
      throw error;
    }
  }

  return (
    <form
      id="form-update-store"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      {update_store_fields.map((field) => (
        <FormFieldRenderer
          fieldData={field}
          control={form.control}
          key={field.name}
        />
      ))}
      <FormFooter
        form={form}
        disabled={formState.isSubmitting}
        name="form-update-store"
      />
    </form>
  );
}
