"use client";

import { Edit2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { apiCall, apiPatch } from "@/lib/api-client";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
  value: string;
  mode: "project" | "feature";
}

export function EditableTitle({ id, value, mode }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState(value || "");
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  function handleChange() {
    if (title.trim() === "") {
      toast.error("Title must be at least 5 characters");
      return;
    }

    startTransition(async () => {
      try {
        const endpoint =
          mode === "feature"
            ? `/api/features/${id}/name`
            : `/api/projects/${id}/name`;

        await apiPatch(endpoint, { name: title });

        setIsOpen(false);
        router.push(`/projects/${id}`);

        toast.success("Title updated successfully");
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to update title",
        );
      }
    });
  }

  return (
    <>
      {isOpen ? (
        <div className="flex items-center gap-2">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value || "")}
            className="max-w-md"
            disabled={isPending}
          />
          <Button
            variant={"outline"}
            disabled={isPending}
            onClick={() => setIsOpen(false)}>
            Cancel
          </Button>

          <Button onClick={handleChange}>Save</Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <h1 className="text-balance text-3xl font-bold tracking-tight">
            {value}
          </h1>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            disabled={isPending}
            onClick={() => setIsOpen(true)}>
            <Edit2 className="h-4 w-4" />
            <span className="sr-only">Edit project name</span>
          </Button>
        </div>
      )}
    </>
  );
}
