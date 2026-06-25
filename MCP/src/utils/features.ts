import type { Feature } from "../lib/types";

export function formatFeature(feature: Feature) {
  return [
    `Id: ${feature.id}`,
    `Name: ${feature.name}`,
    `Description: ${feature.description || "No Description"}`,
    `Status: ${feature.status}`,
    `Effort Estimate : ${feature.effortEstimate}`,
    `Priority : ${feature.priority}`,
    "---",
  ].join("\n");
}
