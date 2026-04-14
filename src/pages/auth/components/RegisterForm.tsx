import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../../components/ui/field";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { formatCep, formatCpfCnpj } from "../utils/formatCpfCnpj";
import { Checkbox } from "../../../components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  AtSignIcon,
  BanknoteIcon,
  CreditCardIcon,
  EyeClosedIcon,
  EyeIcon,
  IdCardIcon,
  LockIcon,
  MapPinIcon,
  StoreIcon,
  UserIcon,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import FormField from "../../../components/FormField";

const onlyNumbers = (value: string) => value.replace(/\D/g, "");

const registerFormSchema = z
  .object({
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
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(12, "Password must be at most 12 characters."),
    isSelling: z.boolean(),
    storeName: z.string().optional(),
    billingType: z.enum(["PIX", "CREDIT_CARD"]).optional(),
  })
  .refine(
    (data) => {
      if (data.isSelling) return data.storeName && data.billingType;
      return true;
    },
    {
      message: "Store name and billing type are required when selling",
      path: ["storeName"],
    },
  );

export default function RegisterForm() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const fields = [
    {
      name: "username",
      label: "Username",
      icon: (
        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      ),
      inputProps: {
        placeholder: "John Doe",
        autoComplete: "on",
      },
    },
    {
      name: "email",
      label: "Email",
      icon: (
        <AtSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      ),
      inputProps: {
        type: "email",
        placeholder: "email@example.com",
      },
    },
    {
      name: "cpfCnpj",
      label: "CPF/CNPJ",
      icon: (
        <IdCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      ),
      inputProps: {
        type: "string",
        placeholder: "000.000.000-00 ou 00.000.000/0000-00",
      },
      transform: (value: string) => {
        const onlyNumbers = value.replace(/\D/g, "");
        const limited = onlyNumbers.slice(0, 14);
        return formatCpfCnpj(limited);
      },
    },
    {
      name: "postalCode",
      label: "CEP",
      icon: (
        <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      ),
      inputProps: {
        type: "string",
        placeholder: "00000-000",
      },
      transform: (value: string) => {
        const onlyNumbers = value.replace(/\D/g, "");
        const limited = onlyNumbers.slice(0, 8);
        return formatCep(limited);
      },
    },
    {
      name: "password",
      label: "Password",
      icon: (
        <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      ),
      inputProps: {
        type: showPassword ? "text" : "password",
        placeholder: "********",
      },
      interactionElement: (
        <div
          onClick={() => setShowPassword((prev) => !prev)}
          className="cursor-pointer"
        >
          {showPassword ? (
            <EyeIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
          ) : (
            <EyeClosedIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
          )}
        </div>
      ),
    },
  ];

  const form = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      username: "",
      email: "",
      cpfCnpj: "",
      postalCode: "",
      password: "",
      isSelling: false,
      storeName: "",
      billingType: "PIX",
    },
  });

  async function onSubmit(data: z.infer<typeof registerFormSchema>) {
    const result = await register(data);
    if (result.isSelling) return navigate("/payment");
    return navigate("home");
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Registration Form</CardTitle>
        <CardDescription>
          Create your account by filling in the information below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="form-rhf-demo"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {fields.map((field) => (
            <FormField
              name={field.name}
              label={field.label}
              icon={field.icon}
              inputProps={field.inputProps}
              control={form.control}
              key={field.name}
              transform={field.transform}
              interactionElement={field.interactionElement}
            />
          ))}

          <FieldGroup>
            <Controller
              name="isSelling"
              control={form.control}
              render={({ field }) => (
                <Field orientation="horizontal">
                  <FieldLabel>Are you selling?</FieldLabel>
                  <Checkbox
                    name={field.name}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </Field>
              )}
            />
          </FieldGroup>

          {form.watch("isSelling") && (
            <FieldGroup>
              <Controller
                name="storeName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Store name</FieldLabel>
                    <div className="relative">
                      <StoreIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
                      <Input
                        {...field}
                        placeholder="Your store name"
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
          )}
          {form.watch("isSelling") && (
            <FieldGroup>
              <Controller
                name="billingType"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation="responsive"
                    data-invalid={fieldState.invalid}
                  >
                    <FieldContent>
                      <FieldLabel htmlFor="form-rhf-select-payment-method">
                        Payment method
                      </FieldLabel>
                      <FieldDescription>
                        Please select a payment method
                      </FieldDescription>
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
                        id="form-rhf-select-payment-method"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem
                          value="PIX"
                          className="flex items-center gap-2"
                        >
                          <BanknoteIcon className="w-4 h-4" />
                          PIX
                        </SelectItem>

                        <SelectItem
                          value="CREDIT_CARD"
                          className="flex items-center gap-2"
                        >
                          <CreditCardIcon className="w-4 h-4" />
                          CREDIT_CARD
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              />
            </FieldGroup>
          )}
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="w-full flex justify-end">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" variant="default" form="form-rhf-demo">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
