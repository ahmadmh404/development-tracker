import Link from "next/link";
import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Feature, Project, Task } from "@/lib/db/schema";
import { ProjectActionsDropdown } from "./project-actions-dropdown";
import { projectIndicatorStyles } from "@/lib/data/projects";

interface ProjectSummaryProps {
  project: Omit<
    Project & {
      features: Pick<
        Feature & { tasks: Pick<Task, "status">[] },
        "id" | "tasks"
      >[];
    },
    "createdAt"
  >;
}

export function ProjectSummary({ project }: ProjectSummaryProps) {
  // Calculate overall progress
  const allTasks = project.features.flatMap((f) => f.tasks);
  const completedTasks = allTasks.filter(
    (t) => t.status === "completed",
  ).length;
  const progress =
    allTasks.length > 0
      ? Math.round((completedTasks / allTasks.length) * 100)
      : 0;
  const totalTasks = allTasks.length;

  const { badge, variant } = projectIndicatorStyles[project.status];

  return (
    <Card className="group transition-colors hover:border-primary/50">
      <CardHeader>
        <div className="relative flex items-start gap-5">
          <div className="w-full flex items-start justify-between gap-4">
            <div className="flex-1 space-y-1">
              <Link href={`/projects/${project.id}`}>
                <CardTitle className="text-xl hover:underline">
                  {project.name}
                </CardTitle>
              </Link>
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>
            <Badge variant={variant} className={badge}>
              {project.status}
            </Badge>
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
            <ProjectActionsDropdown project={project} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {completedTasks}/{totalTasks} tasks
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>
            Updated {new Date(project.lastUpdated).toLocaleDateString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
