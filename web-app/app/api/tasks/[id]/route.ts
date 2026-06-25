/**
 * Single Task API Routes
 *
 * Handles CRUD operations for a single task resource.
 * GET /api/tasks/[id] - Get a single task
 * PUT /api/tasks/[id] - Update a task
 * DELETE /api/tasks/[id] - Delete a task
 */

import { db } from "@/lib/db";
import { tasks, projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { taskSchema } from "@/lib/validations/task";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getTaskById } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

/**
 * GET /api/tasks/[id]
 *
 * Retrieves a single task by ID with nested feature information.
 * Returns 200 OK status with task data.
 * Returns 404 if task not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing task ID
 * @returns NextResponse with task data
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    const task = await getTaskById(id);

    if (!task) {
      throw new ApiError(404, "Task not found");
    }

    return NextResponse.json(
      { data: task } satisfies ApiResponse<typeof task>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * PUT /api/tasks/[id]
 *
 * Updates a task with partial data.
 * Returns 200 OK status with success indicator.
 * Returns 404 if task not found.
 *
 * @param request - NextRequest containing JSON body with partial task data
 * @param params - Route parameters containing task ID
 * @returns NextResponse with success indicator
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    // Check if task exists
    const existingTask = await getTaskById(id);
    if (!existingTask) {
      throw new ApiError(404, "Task not found");
    }

    // Parse and validate partial update data
    const body = await parseBody(request, taskSchema.partial());

    // Update task with new data
    await db
      .update(tasks)
      .set({
        ...existingTask,
        ...body,
        dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
        effortEstimate: body.effortEstimate ? body.effortEstimate : undefined,
      })
      .where(eq(tasks.id, id));

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, existingTask.feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${existingTask.featureId}-tasks`, "max");

    return NextResponse.json(
      { data: { success: true } } satisfies ApiResponse<{ success: boolean }>,
      { status: 200 },
    );
  } catch (error) {
    console.log("update task error: ", error);
    return handleApiError(error);
  }
}

/**
 * DELETE /api/tasks/[id]
 *
 * Deletes a task.
 * Returns 200 OK status with success indicator.
 * Returns 404 if task not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing task ID
 * @returns NextResponse with success indicator
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    // Check if task exists
    const existingTask = await getTaskById(id);
    if (!existingTask) {
      throw new ApiError(404, "Task not found");
    }

    // Delete task (cascade will delete related data)
    await db.delete(tasks).where(eq(tasks.id, id));

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, existingTask.feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${existingTask.featureId}-tasks`, "max");

    return NextResponse.json(
      { data: { success: true } } satisfies ApiResponse<{ success: boolean }>,
      { status: 200 },
    );
  } catch (error) {
    console.log("delete task error: ", error);
    return handleApiError(error);
  }
}
