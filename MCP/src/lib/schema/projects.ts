import { z } from "zod/v4";

import { projectStatuses } from "../constants";

/**
 * Base Project Schema
 */
export const projectSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().default(""),
  status: z.enum(projectStatuses),
  techStack: z.array(z.string()).default([]),
});

/**
 * Get Project By Id Schema
 */
export const getProjectByIdSchema = z.object({
  id: z
    .uuid()
    .describe("The UUID id of the project you wanna retrieve.")
    .min(1, "Enter a valid ID"),
});

/**
 * Search Project Schema
 */
export const searchProjectSchema = z.object({
  search: z
    .string()
    .describe(
      "The search text the most relevant to the project you wanna find. ",
    )
    .min(1, "You can't search for an nothing."),
});
