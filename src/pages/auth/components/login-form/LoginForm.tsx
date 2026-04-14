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
} from "../../../../components/ui/card";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { login_fields } from "./login-fields";
import FormFieldRenderer from "../../../../components/form-field/FormFieldRenderer";
import FormFooter from "../../../../components/FormFooter";

const loginFormSchema = z.object({
  email: z
    .email()
    .min(12, "Email must be at least 12 characters.")
    .max(36, "Email must be at most 36 characters."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(12, "Password must be at most 12 characters."),
});

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { formState } = form;

  async function onSubmit(data: z.infer<typeof loginFormSchema>) {
    await login(data);
    return navigate("/home");
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Login Form</CardTitle>
        <CardDescription>
          Please enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="form-login"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {login_fields.map((field) => (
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
          name="form-login"
        />
      </CardFooter>
    </Card>
  );
}
