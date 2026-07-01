import { Priority, ProjectStatus, TaskStatus } from "@/types";
import { tasks as tasksTable } from "@/db/schema";

// Helper function to calculate progress percentage
export function calculateProgress(
  tasks: Pick<typeof tasksTable.$inferSelect, "status">[],
): number {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  return Math.round((completedTasks / tasks.length) * 100);
}

// Helper to format Priority.
export function formatPriority(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low Priority";

    case "medium":
      return "Normal Priority";

    case "urgent":
      return "High Priority";

    default:
      throw new Error(`Invalid Priority Value ${priority satisfies undefined}`);
  }
}

// Helper to format Priority.
export function formatTaskStatus(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "ToDo";

    case "in-progress":
      return "In Progress";

    case "completed":
      return "Completed";

    case "draft":
      return "Draft";

    case "review":
      return "Reviewing";
    default:
      throw new Error(`Invalid Status Value ${status satisfies undefined}`);
  }
}

// Helper to format Priority.
export function formatProjectStatus(status: ProjectStatus): string {
  switch (status) {
    case "planning":
      return "Planning";

    case "in-progress":
      return "In Progress";

    case "launched":
      return "Launched";

    case "archived":
      return "Archived";

    default:
      throw new Error(`Invalid Status Value ${status satisfies undefined}`);
  }
}
