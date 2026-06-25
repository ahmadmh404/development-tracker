import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";

import { GoogleIcon } from "../icons/google-icon";
import { GithubIcon } from "../icons/github-icon";

interface AuthFormProps {
  type: "sign-in" | "sign-up";
  props?: React.ComponentProps<typeof Card>;
}

export function AuthForm({ props, type }: AuthFormProps) {
  const formTitle = type === "sign-in" ? "Welcome Back" : "Create an account";

  function onClick(provider: "github" | "google") {}

  return (
    <Card {...props} className="w-full sm:max-w-md">
      <CardHeader className="text-center">
        <CardTitle>{formTitle}</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-2">
        <form>
          <FieldGroup>
            <Field>
              <Button variant="outline" type="button">
                <GithubIcon />
                Sign up with Google
              </Button>

              <Button variant="outline" type="button">
                <GoogleIcon />
                Sign up with Google
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
