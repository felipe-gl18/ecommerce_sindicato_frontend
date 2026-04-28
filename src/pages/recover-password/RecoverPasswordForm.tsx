import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import FormFieldRenderer from "../../components/form-field/FormFieldRenderer";
import { recover_password_fields } from "./recover-password-fields";
import FormFooter from "../../components/FormFooter";
import { useAuth } from "../../contexts/AuthContext";
import { useParams } from "react-router-dom";

const recoverPasswordForm = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(12, "Password must be at most 12 characters."),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(12, "Password must be at most 12 characters."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RecoverPasswordForm() {
  const { token } = useParams() as { token: string };
  const { recoverPassword } = useAuth();
  const form = useForm<z.infer<typeof recoverPasswordForm>>({
    resolver: zodResolver(recoverPasswordForm),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof recoverPasswordForm>) {
    await recoverPassword(token, data.password);
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Recover Password Form</CardTitle>
        <CardDescription>
          Please enter your new password and confirm it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="form-recover-password"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {recover_password_fields.map((field) => (
            <FormFieldRenderer
              fieldData={field}
              control={form.control}
              key={field.name}
            />
          ))}
        </form>
      </CardContent>
      <CardFooter>
        <FormFooter
          form={form}
          disabled={formState.isSubmitting}
          name="form-recover-password"
        />
      </CardFooter>
    </Card>
  );
}
