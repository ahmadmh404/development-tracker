"use server";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { SocialProvider } from "better-auth";
import { DEFAULT_CALLBACK_URL } from "@/lib/constants";

interface SocialLoginProps {
  provider: SocialProvider;
  callBackURL?: string;
}

export async function socialSignIn({
  provider,
  callBackURL,
}: SocialLoginProps) {
  try {
    const response = await auth.api.signInSocial({
      headers: await headers(),
      body: { provider, callbackURL: callBackURL ?? DEFAULT_CALLBACK_URL },
    });

    return { url: response.url };
  } catch (error) {
    console.log("social Sign In Error: ", { error });
    throw new Error("Something went wrong");
  }
}

export async function logout() {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });

    return { success: true };
  } catch (error) {
    console.log("logout Error: ", { error });
    throw new Error("Something went wrong");
  }
}
