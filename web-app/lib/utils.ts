import { KanbanItemType, Task } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { useCallback } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// TASKS
// export const compareTasks = useCallback(
//   (current: KanbanItemType[], original: KanbanItemType[]) => {
//     const changed: string[] = [];

//     current.forEach((task) => {
//       const originalTask = original.find((t) => t.id === task.id);

//       if (!originalTask) {
//         changed.push(`${task.title} (deleted)`);
//         return;
//       }

//       const fieldChanges = compareTasksFields(task, originalTask);

//       if (fieldChanges !== null) {
//         return `${originalTask.title}: \n${fieldChanges}`;
//       }
//     });

//     return changed;
//   },
//   [],
// );

// function compareTasksFields(a: KanbanItemType, b: KanbanItemType) {
//   const changes = Object.entries(a).map(([key, value]) => {
//     if (JSON.stringify(value) !== JSON.stringify(b[key])) {
//       return `\t${key}: ${value} → ${b[key]}`;
//     }
//   });

//   if (changes.length === 0) return null;

//   return changes.join("\n");
// }
