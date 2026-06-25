/**
 * Single Project API Routes
 *
 * Handles CRUD operations for a single project resource.
 * GET /api/projects/[id] - Get a single project
 * PATCH /api/projects/[id] - Update a project
 * DELETE /api/projects/[id] - Delete a project
 */

import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { projectSchema } from "@/lib/validations/project";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getProjectById } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

/**
 * GET /api/projects/[id]
 *
 * Retrieves a single project by ID with nested features and tasks.
 * Returns 200 OK status with project data.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing project ID
 * @returns NextResponse with project data
 */
export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    const project = await getProjectById(id);

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    return NextResponse.json(
      { data: project } satisfies ApiResponse<typeof project>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * PATCH /api/projects/[id]
 *
 * Updates a project with partial data.
 * Returns 200 OK status with updated project data.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest containing JSON body with partial project data
 * @param params - Route parameters containing project ID
 * @returns NextResponse with updated project data
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiError(400, "Missing required path parameter");
    }

    // Check if project exists
    const existingProject = await getProjectById(id);
    if (!existingProject) {
      throw new ApiError(404, "Project not found");
    }

    // Parse and validate partial update data
    const body = await parseBody(request, projectSchema.partial());

    // Update project with new data and set lastUpdated to current timestamp
    const [updatedProject] = await db
      .update(projects)
      .set({
        ...body,
        lastUpdated: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();

    revalidateTag("projects", "max");
    revalidateTag(`project-${existingProject.id}`, "max");
    return NextResponse.json(
      { data: updatedProject } satisfies ApiResponse<typeof updatedProject>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * DELETE /api/projects/[id]
 *
 * Deletes a project and all related features, tasks, and decisions (cascade).
 * Returns 200 OK status with success message.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing project ID
 * @returns NextResponse with success message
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

    // Check if project exists
    const existingProject = await getProjectById(id);
    if (!existingProject) {
      throw new ApiError(404, "Project not found");
    }

    // Delete project (cascade will delete related features, tasks, and decisions)
    await db.delete(projects).where(eq(projects.id, id));

    // invalidate project data.
    revalidateTag(`projects`, "max");
    revalidateTag(`project-${existingProject.id}`, "max");

    return NextResponse.json(
      {
        data: { message: "Project deleted successfully" },
      } satisfies ApiResponse<{ message: string }>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
