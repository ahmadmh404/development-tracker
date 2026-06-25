import { Feature } from "@/lib/db/schema";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Priority, TaskStatus } from "@/types";

interface FeatureTooltipProps {
  feature: Pick<
    Feature,
    "status" | "priority" | "name" | "effortEstimate" | "description"
  > & {
    tasks: { status: TaskStatus }[];
  };
}

export function FeatureTooltip({ feature }: FeatureTooltipProps) {
  const completedTasks = feature.tasks.filter(
    (t) => t.status === "completed",
  ).length;
  const totalTasks = feature.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // We use slightly brighter colors since the background is 'bg-foreground'
  const priorityStyles: Record<Priority, string> = {
    urgent: "text-red-400 border-red-400/30",
    medium: "text-amber-400 border-amber-400/30",
    low: "text-blue-400 border-blue-400/30",
  };

  return (
    <div className="flex flex-col gap-3 w-64 py-1">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <h4 className="font-bold leading-none text-[13px] text-background">
            {feature.name}
          </h4>
          <p className="text-[11px] text-background/70 line-clamp-2 leading-snug">
            {feature.description || "No description provided."}
          </p>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "text-[9px] h-4 px-1 uppercase border",
            priorityStyles[feature.priority],
          )}>
          {feature.priority}
        </Badge>
      </div>

      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-medium text-background/60 uppercase tracking-tight">
          <span>Completion</span>
          <span>{Math.round(progress)}%</span>
        </div>
        {/* Note: Ensure Progress component doesn't clash with dark background */}
        <Progress
          value={progress}
          className="h-1 bg-background/20"
          indicatorClassName="!bg-background"
        />
      </div>

      {/* Footer Info */}
      <div className="flex items-center gap-4 pt-2 border-t border-background/10">
        <div className="flex items-center gap-1.5 text-[11px] text-background/80">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>
            {completedTasks}/{totalTasks} Tasks
          </span>
        </div>
        {feature.effortEstimate && (
          <div className="flex items-center gap-1.5 text-[11px] text-background/80">
            <Clock className="h-3.5 w-3.5" />
            <span>{feature.effortEstimate}</span>
          </div>
        )}
      </div>
    </div>
  );
}
