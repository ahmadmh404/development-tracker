"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";

import { toast } from "sonner";
import { socialSignIn } from "@/actions/auth";
import { GoogleIcon } from "../icons/google-icon";
import { GithubIcon } from "../icons/github-icon";
import { cn } from "@/lib/utils";

interface AuthFormProps {
  type: "sign-in" | "sign-up";
  props?: React.ComponentProps<typeof Card>;
}

export function AuthForm({ props, type }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const formTitle = type === "sign-in" ? "Welcome Back" : "Create an account";

  async function onClick(provider: "github" | "google") {
    setIsLoading(true);
    const response = await socialSignIn({ provider });
    setIsLoading(false);

    if (!response.url) {
      toast.error("Something went wrong");
      return;
    }

    router.push(response.url);
  }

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
              <Button
                variant="outline"
                type="button"
                onClick={() => onClick("github")}
                disabled={isLoading}
                className={cn(isLoading && "disabled:cursor-not-allowed")}>
                <GithubIcon />
                Sign up with Github
              </Button>

              <Button
                variant="outline"
                type="button"
                onClick={() => onClick("google")}
                disabled={isLoading}
                className={cn(isLoading && "disabled:cursor-not-allowed")}>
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
