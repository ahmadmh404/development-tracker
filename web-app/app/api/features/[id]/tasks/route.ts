/**
 * Tasks API Routes for a Feature
 *
 * Handles creation of tasks within a feature.
 * POST /api/features/[featureId]/tasks - Create a new task
 */

import { db } from "@/lib/db";
import { tasks, features, projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { taskSchema } from "@/lib/validations/task";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { revalidateTag } from "next/cache";

/**
 * POST /api/features/[featureId]/tasks
 *
 * Creates a new task for a specific feature.
 * Returns 201 Created status with the created task ID.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest containing JSON body with task data
 * @param params - Route parameters containing feature ID
 * @returns NextResponse with created task ID
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    // Check if feature exists
    const feature = await db.query.features.findFirst({
      where: eq(features.id, id),
    });

    if (!feature) {
      throw new ApiError(404, "Feature not found");
    }

    // Parse and validate request body
    const body = await parseBody(request, taskSchema);

    // Insert new task into database
    const [newTask] = await db
      .insert(tasks)
      .values({
        title: body.title,
        description: body.description ?? "",
        status: body.status ?? "dare",
        dueDate: body.dueDate ? new Date(body.dueDate) : null,
        effortEstimate: body.effortEstimate ? body.effortEstimate : null,
        featureId: id,
        createdAt: new Date(),
      })
      .returning({ id: tasks.id });

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${feature.id}-tasks`, "max");

    return NextResponse.json(
      { data: { id: newTask.id } } satisfies ApiResponse<{ id: string }>,
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
