import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { BanknoteIcon, KeyIcon } from "lucide-react";
import { Input } from "./ui/input";
import { usePaymentProvider } from "../contexts/PaymentProviderContext";
import FormFooter from "./FormFooter";
import { useModal } from "../contexts/ModalContext";

const paymentProviderSchema = z.object({
  provider: z.enum(["ASAASTransfer"]),
  apiKey: z.string().min(10, "Please provider a valid API KEY"),
});

export default function PaymentProviderForm({
  options,
}: {
  options?: {
    onSuccess?: () => void;
  };
}) {
  const { closeModal } = useModal();
  const { addPaymentProvider } = usePaymentProvider();

  const form = useForm<z.infer<typeof paymentProviderSchema>>({
    resolver: zodResolver(paymentProviderSchema),
    defaultValues: {
      provider: "ASAASTransfer",
      apiKey: "",
    },
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof paymentProviderSchema>) {
    try {
      await addPaymentProvider(data, options);
      closeModal();
    } catch (error) {
      if (error instanceof Error) console.log(error);
    }
  }

  return (
    <form
      id="form-payment-provider"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <FieldGroup>
        <Controller
          name="provider"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field orientation="responsive" data-invalid={fieldState.invalid}>
              <FieldContent>
                <FieldLabel htmlFor="form-payment-provider-option">
                  Provider
                </FieldLabel>
                {fieldState.invalid && (
                  <FieldError
                    className="text-left w-full"
                    errors={[fieldState.error]}
                  />
                )}
              </FieldContent>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="form-payment-provider-option"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    value="ASAASTransfer"
                    className="flex items-center gap-2"
                  >
                    <BanknoteIcon className="w-4 h-4" />
                    ASAASTransfer
                  </SelectItem>
                </SelectContent>
              </Select>
            </Field>
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="apiKey"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-payment-provider-apikey">
                API Key
              </FieldLabel>
              <FieldDescription>
                You can find your API Key at the provider platform
              </FieldDescription>
              <div className="relative">
                <KeyIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                <Input
                  {...field}
                  id="form-payment-provider-apikey"
                  aria-invalid={fieldState.invalid}
                  placeholder="A1ioo13ioi310i10i0i01"
                  autoComplete="off"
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

      <FormFooter
        form={form}
        disabled={formState.isSubmitting}
        name="form-payment-provider"
      />
    </form>
  );
}
