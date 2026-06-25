/**
 * Project Progress API Route
 *
 * GET /api/projects/[id]/progress - Calculate project progress
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { handleApiError } from "@/app/api/lib/errors";
import type { ApiResponse } from "@/app/api/lib/types";

/**
 * GET /api/projects/[id]/progress
 *
 * Calculates project progress based on completed tasks.
 * Returns 200 OK status with progress percentage.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing project ID
 * @returns NextResponse with progress data
 */
export async function GET(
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

    // Fetch project with features and tasks
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, id),
      with: {
        features: {
          with: {
            tasks: {
              columns: {
                status: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Calculate progress
    const allTasks = project.features.flatMap((f) => f.tasks);
    if (allTasks.length === 0) {
      return NextResponse.json(
        { data: { progress: 0 } } satisfies ApiResponse<{ progress: number }>,
        { status: 200 },
      );
    }

    const completedTasks = allTasks.filter(
      (t) => t.status === "completed",
    ).length;
    const progress = Math.round((completedTasks / allTasks.length) * 100);

    return NextResponse.json(
      { data: { progress } } satisfies ApiResponse<{ progress: number }>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
