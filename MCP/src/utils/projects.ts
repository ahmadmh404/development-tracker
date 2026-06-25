import type { Project } from "../lib/types";

export function formatProject(project: Project) {
  return [
    `Id: ${project.id}`,
    `Name: ${project.name}`,
    `Description: ${project.description || "No Description"}`,
    `Status: ${project.status}`,
    `Tech Stack: ${project.techStack}`,
    `Last Updated At: ${project.lastUpdated}`,
    "---",
  ].join("\n");
}
