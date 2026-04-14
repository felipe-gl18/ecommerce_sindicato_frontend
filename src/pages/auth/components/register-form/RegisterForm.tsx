import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Field } from "../../../../components/ui/field";
import { register_fields } from "./register-fields";
import FormFieldRenderer from "../../../../components/form-field/FormFieldRenderer";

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

  const values = form.watch();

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
          id="form-register"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {register_fields
            .filter((field) => !field.condition || field.condition(values))
            .map((field) => (
              <FormFieldRenderer
                fieldData={field}
                control={form.control}
                key={field.name}
              />
            ))}
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="w-full flex justify-end">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" variant="default" form="form-register">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
