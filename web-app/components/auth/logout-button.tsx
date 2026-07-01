"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { logout } from "@/actions/auth";
import { DropdownMenuItem } from "../ui/dropdown-menu";

import { toast } from "sonner";
import { LogOutIcon } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      const response = await logout();
      console.log({ response });
      if (response.success) {
        toast.success("Successfully Logged");
        router.push("/sign-in");
      } else {
        toast.error("something went wrong");
      }
    });
  }

  return (
    <DropdownMenuItem
      variant="destructive"
      onClick={handleLogout}
      disabled={isPending}>
      <LogOutIcon className="size-4 text-rose-500" />
      <span className="text-rose-500"> Logout</span>
    </DropdownMenuItem>
  );
}
