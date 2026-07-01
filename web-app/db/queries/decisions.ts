"use server";

import { eq } from "drizzle-orm";
import { decisions, features, tasks } from "../schema";
import { db } from "..";
import { cacheTag } from "next/cache";

/**
 * Retrieves the decisions of given project ID.
 *
 * @param projectId - The project ID.
 * @returns The project's decisions, or an empty array if there is not
 */

export async function getDecisionsByProjectId(projectId: string) {
  "use cache";
  cacheTag(`project-${projectId}-decisions`);

  const projectFeatures = await db.query.features.findMany({
    where: eq(features.projectId, projectId),
    columns: { id: true },
    with: { decisions: { columns: { createdAt: false } } },
  });

  return projectFeatures.flatMap((feature) => feature.decisions);
}

/**
 * Retrieves the decisions of certain feature by it's ID.
 *
 * @param featureId - The feature ID.
 * @returns The feature decisions, or an empty array if there is not
 */
export async function getDecisionsByFeatureId(featureId: string) {
  "use cache";
  cacheTag(`feature-${featureId}-decisions`);

  return db.query.decisions.findMany({
    where: eq(tasks.featureId, featureId),
    columns: { createdAt: false },
  });
}

/**
 * Retrieves a single decision by ID with nested feature information.
 *
 * @param id - The decision ID
 * @returns Decision with feature.projectId, or null if not found
 */
export async function getDecisionById(id: string) {
  return db.query.decisions.findFirst({
    where: eq(decisions.id, id),
    columns: { id: true, featureId: true },
    with: { feature: { columns: { projectId: true } } },
  });
}
