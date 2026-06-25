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
import { FeatureStatus } from "@/types";
import { apiPatch, ApiClientError } from "@/lib/api-client";
import { toast } from "sonner";
import { featureStatuses } from "@/lib/validations";
import { formatTaskStatus } from "@/lib/formatters";

interface FeatureStatusSwitcherProps {
  featureId: string;
  status: FeatureStatus;
}

function FeatureStatusSwitcher({
  featureId,
  status,
}: FeatureStatusSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleChange(newStatus: FeatureStatus) {
    startTransition(async () => {
      try {
        await apiPatch(`/api/features/${featureId}`, { status: newStatus });
        toast.success("Feature status updated successfully.");
        router.refresh();
      } catch (error) {
        if (error instanceof ApiClientError) {
          toast.error(error.message);
        } else {
          toast.error("Failed to update feature status");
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
        <SelectTrigger className="w-37.5">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {featureStatuses.map((status) => (
            <SelectItem key={status} value={status}>
              {formatTaskStatus(status)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default FeatureStatusSwitcher;
