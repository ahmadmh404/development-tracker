"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { FEATURE_SECTIONS } from "@/lib/constants";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export function FeatureSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [currentSection, setCurrentSection] = useState("tasks");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCurrentSection(params.get("section") || "tasks");
  }, []);

  const handleSelectSection = useCallback(
    (section: string) => {
      setCurrentSection(section);
      const url = `${pathname}?section=${section}`;
      router.push(url);
    },
    [pathname, router],
  );

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Feature Explorer</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {FEATURE_SECTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.value;

            return (
              <SidebarMenuItem key={item.value}>
                <SidebarMenuButton
                  isActive={isActive}
                  onClick={() => handleSelectSection(item.value)}
                  tooltip={item.label}
                  className="transition-colors"
                >
                  <Icon
                    className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
