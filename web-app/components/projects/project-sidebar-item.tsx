"use client";

import { Project } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { projectIndicatorStyles } from "@/lib/data/projects";
import { ProjectStatus } from "@/types";

export function ProjectSidebarItem({
  project,
  isActive,
}: {
  project: Pick<Project, "id" | "name" | "status">;
  isActive?: boolean;
}) {
  const pathname = usePathname();
  const isCurrentRoute = pathname.startsWith(`/projects/${project.id}`);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isCurrentRoute}
        tooltip={project.name}
      >
        <Link href={`/projects/${project.id}`}>
          <StatusIndicator status={project.status} />
          <span className="truncate">{project.name}</span>
          {isActive && (
            <span className="ml-auto h-2 w-2 rounded-full bg-sidebar-primary" />
          )}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function StatusIndicator({ status }: { status: ProjectStatus }) {
  const colorClass = cn(
    "h-2 w-2 rounded-full",
    projectIndicatorStyles[status].bg,
  );

  return <div className={colorClass} />;
}
