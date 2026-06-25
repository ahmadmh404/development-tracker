"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ProjectStatus } from "@/types";
import { apiPatch, ApiClientError } from "@/lib/api-client";
import { toast } from "sonner";
import { projectStatuses } from "@/lib/validations";
import { formatProjectStatus } from "@/lib/formatters";

interface ProjectStatusSwitcherProps {
  projectId: string;
  status: ProjectStatus;
}

function ProjectStatusSwitcher({
  projectId,
  status,
}: ProjectStatusSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleChange(newStatus: ProjectStatus) {
    startTransition(async () => {
      try {
        await apiPatch(`/api/projects/${projectId}`, { status: newStatus });
        toast.success("Project status updated successfully.");
        router.refresh();
      } catch (error) {
        if (error instanceof ApiClientError) {
          toast.error(error.message);
        } else {
          toast.error("Failed to update project status");
        }
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        open={open}
        onOpenChange={setOpen}
        defaultValue={status}
        onValueChange={handleChange}
        disabled={isPending}>
        <SelectTrigger className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {projectStatuses.map((status) => (
            <SelectItem key={status} value={status}>
              {formatProjectStatus(status)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default ProjectStatusSwitcher;
