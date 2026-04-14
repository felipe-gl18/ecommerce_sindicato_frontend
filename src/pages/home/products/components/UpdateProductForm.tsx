import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../../../components/ui/field";
import {
  BoxesIcon,
  DollarSignIcon,
  FileTextIcon,
  PackageIcon,
} from "lucide-react";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { useState, type ChangeEvent } from "react";
import { useProducts } from "../../../../contexts/ProductsContext";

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
  const { updateProduct } = useProducts();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const form = useForm<z.infer<typeof updateProductFormSchema>>({
    resolver: zodResolver(updateProductFormSchema),
    defaultValues,
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof updateProductFormSchema>) {
    await updateProduct(data, selectedFile, productId, options);
  }

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
  }

  return (
    <form
      id="form-update-product"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Name</FieldLabel>
              <div className="relative">
                <PackageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                <Input
                  {...field}
                  type="text"
                  placeholder="Keyboard Tomate"
                  aria-invalid={fieldState.invalid}
                  className="pl-10"
                />
              </div>
              {fieldState.invalid && (
                <FieldError
                  className="text-left w-full"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <FieldGroup>
        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Description</FieldLabel>
              <div className="relative">
                <FileTextIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                <Input
                  {...field}
                  type="text"
                  placeholder="The best keyboard on the market"
                  aria-invalid={fieldState.invalid}
                  className="pl-10"
                />
              </div>
              {fieldState.invalid && (
                <FieldError
                  className="text-left w-full"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <FieldGroup>
        <Controller
          name="price"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Price</FieldLabel>
              <div className="relative">
                <DollarSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                <Input
                  {...field}
                  type="number"
                  placeholder="120,23"
                  aria-invalid={fieldState.invalid}
                  className="pl-10"
                  onChange={(e) => field.onChange(e.target.valueAsNumber)}
                />
              </div>
              {fieldState.invalid && (
                <FieldError
                  className="text-left w-full"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <FieldGroup>
        <Controller
          name="stock"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Stock</FieldLabel>
              <div className="relative">
                <BoxesIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                <Input
                  {...field}
                  type="number"
                  placeholder="100"
                  aria-invalid={fieldState.invalid}
                  className="pl-10"
                  onChange={(e) => field.onChange(e.target.valueAsNumber)}
                />
              </div>
              {fieldState.invalid && (
                <FieldError
                  className="text-left w-full"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <FieldGroup>
        <Field>
          <FieldLabel>Photo</FieldLabel>
          <Input onChange={(e) => handleFile(e)} id="picture" type="file" />
          <FieldDescription>Select a pciture for the product</FieldDescription>
        </Field>
      </FieldGroup>
      <Field orientation="horizontal" className="w-full flex justify-end">
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button
          disabled={formState.isSubmitting}
          type="submit"
          variant="default"
          form="form-update-product"
        >
          {formState.isSubmitting ? "Updating..." : "Update"}
        </Button>
      </Field>
    </form>
  );
}
