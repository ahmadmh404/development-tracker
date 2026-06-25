/**
 * Project Name API Route
 *
 * PATCH /api/projects/[id]/name - Edit project name
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { features, projects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { z } from "zod";

// Schema for name update
const nameSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
});

/**
 * PATCH /api/projects/[id]/name
 *
 * Updates the project name.
 * Returns 200 OK status with success indicator.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest containing JSON body with name field
 * @param params - Route parameters containing project ID
 * @returns NextResponse with success indicator
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Missing required path parameter" },
        { status: 400 },
      );
    }

    // Check if project exists
    const existingProject = await db.query.projects.findFirst({
      where: eq(projects.id, id),
    });

    if (!existingProject) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Parse and validate request body
    const body = await parseBody(request, nameSchema);

    // Update project name
    const [updatedProject] = await db
      .update(projects)
      .set({
        name: body.name,
        lastUpdated: new Date(),
      })
      .where(eq(projects.id, id))
      .returning({
        projectId: projects.id,
      });

    // revalidate boh project and specific project cache.
    revalidateTag("projects", "max");
    revalidateTag(`project-${updatedProject.projectId}`, "max");

    return NextResponse.json(
      { data: { success: true } } satisfies ApiResponse<{ success: boolean }>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
