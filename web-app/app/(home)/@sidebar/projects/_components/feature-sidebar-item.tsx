"use client";

import { usePathname } from "next/navigation";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { FeatureTooltip } from "./feature-tooltip";
import { CustomLink } from "@/components/custom-link";

export function FeatureSidebarItem({ feature }: { feature: any }) {
  const pathname = usePathname();
  const isActive = pathname.includes(`/features/${feature.id}`);

  return (
    <SidebarMenuItem>
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarMenuButton
            asChild
            isActive={isActive}
            className="group/item transition-all">
            <CustomLink
              href={`/projects/${feature.projectId}/features/${feature.id}`}>
              <div
                className={cn(
                  "h-1.5 w-1.5 rounded-full shrink-0 transition-transform group-hover/item:scale-125",
                  feature.status === "completed"
                    ? "bg-emerald-500"
                    : "bg-sky-400",
                )}
              />
              <span className="truncate">{feature.name}</span>
            </CustomLink>
          </SidebarMenuButton>
        </TooltipTrigger>

        <TooltipContent
          side="right"
          align="start"
          sideOffset={8}
          className="p-3 shadow-2xl">
          <FeatureTooltip feature={feature} />
        </TooltipContent>
      </Tooltip>
    </SidebarMenuItem>
  );
}
