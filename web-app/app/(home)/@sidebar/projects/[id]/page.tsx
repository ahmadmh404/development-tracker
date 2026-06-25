import { Suspense } from "react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
} from "@/components/ui/sidebar";
import { SidebarErrorBoundary } from "@/components/error-boundary";
import { getFeaturesByProjectId } from "@/lib/db/queries";
import { FeatureSidebarItem } from "../_components/feature-sidebar-item";

interface SingleProjectSidebarPageProps {
  params: Promise<{ id: string }>;
}

export default function SingleProjectSidebarPage({
  params,
}: SingleProjectSidebarPageProps) {
  return (
    <Suspense fallback={<FeaturesLoading />}>
      <FeatureSidebarGroup params={params} />
    </Suspense>
  );
}

async function FeatureSidebarGroup({ params }: SingleProjectSidebarPageProps) {
  const { id } = await params;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Project Features</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarErrorBoundary>
          <Suspense fallback={<FeaturesLoading />}>
            <FeatureList projectId={id} />
          </Suspense>
        </SidebarErrorBoundary>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

async function FeatureList({ projectId }: { projectId: string }) {
  const features = await getFeaturesByProjectId(projectId);

  if (!features.length) {
    return (
      <div className="px-4 py-2 text-xs text-muted-foreground italic">
        No features found.
      </div>
    );
  }

  return (
    <SidebarMenu>
      {features.map((feature) => (
        <FeatureSidebarItem key={feature.id} feature={feature} />
      ))}
    </SidebarMenu>
  );
}

function FeaturesLoading() {
  return (
    <SidebarMenu>
      {[1, 2, 3].map((i) => (
        <SidebarMenuItem key={i}>
          <SidebarMenuSkeleton />
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
