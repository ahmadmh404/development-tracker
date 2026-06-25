/**
 * Projects API Routes
 *
 * Handles CRUD operations for projects resource.
 * GET /api/projects - List all projects
 * POST /api/projects - Create a new project
 */

import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { projectSchema } from "@/lib/validations/project";
import { handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getProjects } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

/**
 * GET /api/projects
 *
 * Retrieves all projects with nested features and tasks.
 * Returns 200 OK status with array of projects.
 *
 * @returns NextResponse with array of projects
 */
export async function GET(): Promise<NextResponse> {
  try {
    const allProjects = await getProjects();

    return NextResponse.json(
      { data: allProjects } satisfies ApiResponse<typeof allProjects>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * POST /api/projects
 *
 * Creates a new project with validated request body.
 * Returns 201 Created status with the created project.
 *
 * @param request - NextRequest containing JSON body with project data
 * @returns NextResponse with created project
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await parseBody(request, projectSchema);

    const [newProject] = await db
      .insert(projects)
      .values({
        name: body.name,
        description: body.description ?? "",
        status: body.status ?? "planning",
        techStack: body.techStack ?? [],
      })
      .returning();

    revalidateTag("projects", "max");
    return NextResponse.json(
      { data: newProject } satisfies ApiResponse<typeof newProject>,
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
