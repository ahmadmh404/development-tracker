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
import { Priority } from "@/types";
import { apiPatch, ApiClientError } from "@/lib/api-client";
import { toast } from "sonner";
import { priorities } from "@/lib/validations";
import { formatPriority } from "@/lib/formatters";

interface FeaturePrioritySwitcherProps {
  featureId: string;
  priority: Priority;
}

function FeaturePrioritySwitcher({
  featureId,
  priority,
}: FeaturePrioritySwitcherProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleChange(newPriority: Priority) {
    startTransition(async () => {
      try {
        await apiPatch(`/api/features/${featureId}`, { priority: newPriority });
        toast.success("Feature priority updated successfully.");
        router.refresh();
      } catch (error) {
        if (error instanceof ApiClientError) {
          toast.error(error.message);
        } else {
          toast.error("Failed to update feature priority");
        }
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        open={open}
        onOpenChange={setOpen}
        defaultValue={priority}
        onValueChange={handleChange}
        disabled={isPending}>
        <SelectTrigger className="w-32.5">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {priorities.map((priority) => (
            <SelectItem key={priority} value={priority}>
              {formatPriority(priority)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default FeaturePrioritySwitcher;
