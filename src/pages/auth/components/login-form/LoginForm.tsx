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
import { Field } from "../../../../components/ui/field";
import { Button } from "../../../../components/ui/button";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { login_fields } from "./login-fields";
import FormFieldRenderer from "../../../../components/form-field/FormFieldRenderer";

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
          id="form-rhf-demo"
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
