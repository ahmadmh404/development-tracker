import { User } from "better-auth";
import { UserAvatar } from "../shared/user-avatar";
import { USER_AVATAR_PLACEHOLDER } from "@/lib/constants";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  FolderOpenIcon,
  ListTodoIcon,
  SettingsIcon,
  UserCircleIcon,
} from "lucide-react";
import { LogoutButton } from "../auth/logout-button";

interface UserButtonProps {
  user: User;
}

export function UserButton({ user }: UserButtonProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"ghost"} size={"icon"} className="rounded-full">
          <UserAvatar
            imageUrl={user.image ?? USER_AVATAR_PLACEHOLDER}
            name={user.name}
            size={"md"}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <div className="w-full sm:w-xs flex flex-col justify-center gap-4 px-5 py-4">
          {/* User info */}
          <div className="flex items-center gap-3">
            <UserAvatar
              imageUrl={user.image ?? USER_AVATAR_PLACEHOLDER}
              name={user.name}
              size={"lg"}
            />

            <div className="space-y-0.5">
              <h2 className="text-sm font-semibold">{user.name}</h2>
              <p className="text-xs text-muted-foreground">{user.email}</p>

              {/* TODO: Short Term: Add Roles */}
              {/* TODO: Long Term: Add Project Based Content (Though) */}
            </div>
          </div>

          {/* Separator */}
          <DropdownMenuSeparator />

          {/* Available Links */}
          <div className="space-y-2">
            <DropdownMenuItem>
              <Link className="flex items-center gap-2" href={"/profile"}>
                <UserCircleIcon className="size-4" />
                <span> Profile</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link className="flex items-center gap-2" href={"/projects"}>
                <FolderOpenIcon className="size-4" />
                <span> Active Projects</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link className="flex items-center gap-2" href={"/projects"}>
                <ListTodoIcon className="size-4" />
                <span> Assigned Tasks</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link className="flex items-center gap-2" href={"/projects"}>
                <SettingsIcon className="size-4" />
                <span> Settings</span>
              </Link>
            </DropdownMenuItem>

            <LogoutButton />
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
