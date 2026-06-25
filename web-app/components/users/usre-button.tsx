"use client";

import { Button } from "../ui/button";
import { UserAvatar } from "../shared/user-avatar";
import { User } from "@/lib/db/schema";
import { useState } from "react";
import { UserView } from "./use-view";

interface UserButtonProps {
  user: User;
}

export function UserButton({ user }: UserButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <UserView user={user}>
      <Button
        asChild
        variant={"ghost"}
        onClick={() => setIsOpen(true)}
        className="hover:bg-transparent bg-transparent">
        <UserAvatar imageUrl={user.image} name={user.name} size={"sm"} />
      </Button>
    </UserView>
  );
}
