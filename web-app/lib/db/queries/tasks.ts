"use server";

import { cacheTag } from "next/cache";

import { db } from "..";
import { eq } from "drizzle-orm";
import { tasks } from "../schema";

/**
 * Retrieves the tasks of certain feature by it's ID.
 *
 * @param featureId - The feature ID.
 * @returns The feature tasks, or an empty array if there is not
 */
export async function getTasksByFeatureId(featureId: string) {
  "use cache";
  cacheTag(`feature-${featureId}-tasks`);

  return db.query.tasks.findMany({
    where: eq(tasks.featureId, featureId),
    columns: { createdAt: false },
  });
}

/**
 * Retrieves a single task by ID with nested feature information.
 *
 * @param id - The task ID
 * @returns Task with feature.projectId, or null if not found
 */
export async function getTaskById(id: string) {
  "use cache";
  cacheTag(`task-${id}`);

  return db.query.tasks.findFirst({
    where: eq(tasks.id, id),
    columns: { id: true, featureId: true },
    with: { feature: { columns: { projectId: true } } },
  });
}
