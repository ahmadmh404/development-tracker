"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNavigationBlocker } from "@/contexts/navigation-blocker"; // adjust if you put context elsewhere
import type { ComponentProps } from "react";

type CustomLinkProps = ComponentProps<typeof Link>;

export function CustomLink({ children, ...props }: CustomLinkProps) {
  const { isBlocked } = useNavigationBlocker();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isBlocked) {
      const confirmed = window.confirm(
        "You have unsaved changes in the tasks kanban.\n\nLeave anyway?",
      );
      if (!confirmed) {
        e.preventDefault();
        return;
      }
    }
    // If confirmed → let Next.js Link do its normal navigation
  };

  return (
    <Link onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
