import { User } from "@/lib/db/schema";
import { UserAvatar } from "../shared/user-avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ReactNode } from "react";

interface UserViewProps {
  user: User;
  children: ReactNode;
}

export function UserView({ user, children }: UserViewProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent>
        <div className="w-full sm:max-w-62.5 flex justify-center items-center gap-6 px-5 py-4">
          <UserAvatar imageUrl={user.image} name={user.name} size={"xl"} />

          <div className="space-y-1 text-center">
            <h2 className="text-2xl font-black">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>

            {/* TODO: Short Term: Add Roles */}
            {/* TODO: Long Term: Add Project Based Content (Though) */}
          </div>

          <div className="flex flex-col gap-y-1">
            {/* TODO: add userLinks, add visibility prop to that link item. */}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
