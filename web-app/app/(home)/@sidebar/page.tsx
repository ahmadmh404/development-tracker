import { SidebarErrorBoundary } from "@/components/error-boundary";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
} from "@/components/ui/sidebar";
import { Suspense } from "react";
import { SidebarProjectsEmpty } from "@/components/projects/sidebar-projects-empty";
import { ProjectSidebarItem } from "@/components/projects/project-sidebar-item";
import { getActiveProject, getProjects } from "@/lib/db/queries/projects";

export default function DashboardSidebar() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarErrorBoundary>
          <Suspense fallback={<ProjectsLoadingSkeleton />}>
            <ProjectsList />
          </Suspense>
        </SidebarErrorBoundary>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function ProjectsLoadingSkeleton() {
  return (
    <SidebarMenu>
      {[1, 2, 3, 4].map((i) => (
        <SidebarMenuItem key={i}>
          <SidebarMenuSkeleton showIcon />
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

async function ProjectsList() {
  const [projects, activeProject] = await Promise.all([
    getProjects(),
    getActiveProject(),
  ]);

  console.log("projects: ", { projects });

  if (projects.length === 0) {
    return <SidebarProjectsEmpty />;
  }

  console.log("where am I? ");

  return (
    <SidebarMenu>
      {projects.map((project) => (
        <ProjectSidebarItem
          key={project.id}
          project={project}
          isActive={project.id === activeProject?.id}
        />
      ))}
    </SidebarMenu>
  );
}
