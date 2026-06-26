import { Suspense } from "react";
import { Plus, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { TaskItem } from "@/components/tasks/task-item";
import { DecisionCard } from "@/components/decisions/decision-card";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { TaskDialog } from "@/components/tasks/task-dialog";
import { DecisionDialog } from "@/components/decisions/decision-dialog";
import { EditableTitle } from "@/components/editable-title";
import { cn } from "@/lib/utils";
import { FeaturePageLoading } from "@/components/loading";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import FeaturePrioritySwitcher from "@/components/features/feature-priority-switcher.";
import FeatureStatusSwitcher from "@/components/features/feature-status-switcher";
import {
  getDecisionsByFeatureId,
  getFeatureById,
  getTasksByFeatureId,
} from "@/lib/db/queries";
import { FeatureKanbanBoard } from "@/components/tasks/feature-kanban-board";

interface FeaturePageProps {
  params: Promise<{
    featureId: string;
  }>;
  searchParams: Promise<{ section: "tasks" | "decisions" }>;
}

export default function FeatureDetailPage(props: FeaturePageProps) {
  return (
    <Suspense fallback={<FeaturePageLoading />}>
      <SuspendedPage {...props} />
    </Suspense>
  );
}

async function SuspendedPage(props: FeaturePageProps) {
  const { featureId } = await props.params;
  const { section } = await props.searchParams;

  const feature = await getFeatureById(featureId);

  if (!feature || !feature.project) {
    return (
      <div className="container mx-auto p-6 md:p-8">
        <ErrorState
          title="Feature not found"
          message="The feature you're looking for doesn't exist or has been deleted."
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6 p-6 md:p-8">
      {/* Breadcrumb */}
      <AppBreadcrumb
        items={[
          { label: "Dashboard", href: "/" },
          {
            label: feature.project.name,
            href: `/projects/${feature.project.id}`,
          },
          { label: feature.name },
        ]}
      />

      {/* Feature Header */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 space-y-2">
            <EditableTitle
              id={feature.id}
              value={feature.name}
              mode="feature"
            />
            <p className="text-pretty text-muted-foreground">
              {feature.description}
            </p>
          </div>

          {/* Feature Priority and Status */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Filtering with search params */}
            <FeaturePrioritySwitcher
              featureId={feature.id}
              priority={feature.priority}
            />

            <FeatureStatusSwitcher
              featureId={feature.id}
              status={feature.status}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline">Estimate: {feature.effortEstimate}</Badge>
        </div>
      </div>

      {/* Main Content - Tasks and Decisions */}
      {/* Mobile: Flex column layout */}
      <div className="flex flex-col gap-6 lg:hidden">
        {/* Tasks Section */}
        <FeatureTasks featureId={feature.id} className="space-y-4" />

        {/* Decisions Section */}
        <FeatureDecisions featureId={feature.id} className="space-y-4" />
      </div>

      {/* Desktop: Resizable panels */}
      <div className="hidden lg:block">
        {/* Tasks Panel */}
        {section === "tasks" ? (
          <FeatureTasks
            featureId={featureId}
            className="h-full space-y-6 pr-4"
          />
        ) : (
          <FeatureDecisions
            featureId={feature.id}
            className="h-full space-y-6 pl-4"
          />
        )}
        {/* Decisions Panel */}
      </div>
    </div>
  );
}

async function FeatureTasks({
  featureId,
  className,
}: {
  featureId: string;
  className?: string;
}) {
  const tasks = await getTasksByFeatureId(featureId);

  return (
    <div className={cn("", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <TaskDialog featureId={featureId}>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </TaskDialog>
      </div>

      {/* Column-based task layout */}
      <FeatureKanbanBoard tasks={tasks} />
    </div>
  );
}

async function FeatureDecisions({
  className,
  featureId,
}: {
  className: string;
  featureId: string;
}) {
  const decisions = await getDecisionsByFeatureId(featureId);

  return (
    <div className={cn(className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Decisions</h2>
        <DecisionDialog featureId={featureId}>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Log Decision
          </Button>
        </DecisionDialog>
      </div>

      <div className="space-y-4">
        {decisions.length === 0 ? (
          <EmptyState
            icon={Lightbulb}
            title="No decisions yet"
            description="Log decisions made during development."
          />
        ) : (
          decisions.map((decision) => (
            <DecisionCard
              key={decision.id}
              decision={decision}
              featureId={featureId}
            />
          ))
        )}
      </div>
    </div>
  );
}
