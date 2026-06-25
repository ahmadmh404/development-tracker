"use client";

import Link from "next/link";
import { Edit2, Trash2, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Feature, tasks } from "@/lib/db/schema";
import { EmptyState } from "@/components/empty-state";
import { FeatureDialog } from "../features/feature-dialog";
import { DeleteDialog } from "../delete-dialog";
import { apiCall } from "@/lib/api-client";
import { priorityColors, StatusIcon } from "@/lib/data/tasks";
import { cn } from "@/lib/utils";

interface FeatureListProps {
  features: Omit<
    Feature & { tasks: Pick<typeof tasks.$inferSelect, "status">[] },
    "createdAt"
  >[];
  projectId: string;
}

export function FeatureList({ features, projectId }: FeatureListProps) {
  if (features.length === 0) {
    return (
      <EmptyState
        icon={Layers}
        title="No features yet"
        description="Add your first feature to start tracking progress."
      />
    );
  }

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Feature</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Tasks</TableHead>
            <TableHead className="w-25">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {features.map((feature) => {
            const completedTasks = feature.tasks.filter(
              (t) => t.status === "completed",
            ).length;
            const totalTasks = feature.tasks.length;
            const progress =
              totalTasks > 0
                ? Math.round((completedTasks / totalTasks) * 100)
                : 0;

            return (
              <TableRow key={feature.id}>
                <TableCell>
                  <Link
                    href={`/projects/${projectId}/features/${feature.id}`}
                    className="font-medium hover:underline"
                  >
                    {feature.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      priorityColors[feature.priority].text,
                      priorityColors[feature.priority].bg,
                    )}
                  >
                    {feature.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StatusIcon statusId={feature.status} />
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {completedTasks}/{totalTasks} done
                    {totalTasks > 0 && (
                      <span className="ml-2 text-xs">({progress}%)</span>
                    )}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <FeatureDialog projectId={projectId} feature={feature}>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit2 className="h-4 w-4" />
                        <span className="sr-only">Edit feature</span>
                      </Button>
                    </FeatureDialog>
                    <DeleteDialog
                      title="Delete Feature"
                      description="Are you sure you wanna delete this feature?"
                      onConfirm={() =>
                        apiCall(`/api/features/${feature.id}`, {
                          method: "DELETE",
                        })
                      }
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete feature</span>
                      </Button>
                    </DeleteDialog>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
