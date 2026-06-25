import * as z from "zod";
import { featureStatuses, priorities, projectStatuses } from "./constants.js";

// ============== PROJECT SCHEMA =================

// ================ FEATURE SCHEMA =================

/**
 * Base Feature Schema
 */

export const featureSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().default(""),
  priority: z.enum(priorities),
  status: z.enum(featureStatuses),
  effortEstimate: z.string().nullable().nullable(),
});

/**
 * get project's features.
 */
export const getProjectFeaturesSchema = z.object({
  projectId: z.string().uuid(),
});

/**
 * Get Feature Details Schema
 */
export const getFeatureByIdSchema = z.object({
  projectId: z
    .uuid()
    .describe("The UUID id of th project you want to retrieve the feature from")
    .min(1, "Enter a valid ID"),
  featureId: z
    .uuid()
    .describe("The UUID id of the specific feature you want to retrieve.")
    .min(1, "Enter a valid ID"),
});

/**
 * Search Feature Schema
 */
export const searchFeatureSchema = z.object({
  search: z
    .string()
    .describe(
      "The search text the most relevant to the feature you wanna find. ",
    )
    .min(1, "You can't search for an empty string."),
});
