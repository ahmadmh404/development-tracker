"use server";

import { cacheTag } from "next/cache";
import { db } from "@/lib/db";
import {
  Decision,
  Feature,
  features,
  Project,
  Task,
  tasks,
} from "@/lib/db/schema";
import { eq } from "drizzle-orm";

/**
 * Retrieves all features (id, name, status, projectId).
 */
export async function getFeatures(): Promise<
  Pick<Feature, "id" | "name" | "status" | "projectId">[]
> {
  "use cache";
  cacheTag("features");

  return db.query.features.findMany({
    columns: { id: true, name: true, status: true, projectId: true },
  });
}
/**
 * Retrieves a single feature by ID with nested decisions and tasks.
 *
 *  TODO: for optimization purposes add `mode` of `shorten`,`normal` to the query and cache.
 * @param id - The feature ID
 * @returns Feature with nested decisions and tasks, or null if not found
 */

// TODO: Add query optimization options later
export async function getFeatureById(featureId: string): Promise<
  | (Feature & {
      project: Pick<Project, "id" | "name">;
      decisions: Pick<Decision, "id">[];
      tasks: Pick<Task, "id" | "status">[];
    })
  | null
> {
  "use cache";
  cacheTag(`feature-${featureId}`);

  const result = await db.query.features.findFirst({
    where: eq(features.id, featureId),
    with: {
      project: { columns: { id: true, name: true } },
      decisions: { columns: { id: true } },
      tasks: { columns: { id: true, status: true } },
    },
  });

  return result != null ? result : null;
}

/**
 * Retrieves all features for a specific project.
 *
 * @param projectId - The project ID
 * @returns Array of features for the project
 */
export async function getFeaturesByProjectId(
  projectId: string,
): Promise<
  Omit<
    Feature & { tasks: Pick<typeof tasks.$inferSelect, "status">[] },
    "createdAt"
  >[]
> {
  "use cache";
  cacheTag(`project-${projectId}-features`);

  return db.query.features.findMany({
    where: eq(features.projectId, projectId),
    columns: { createdAt: false },
    with: { tasks: { columns: { status: true } } },
  });
}
