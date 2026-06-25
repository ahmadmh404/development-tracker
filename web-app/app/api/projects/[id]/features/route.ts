/**
 * Features API Routes for a Project
 *
 * Handles CRUD operations for features within a project.
 * GET /api/projects/[projectId]/features - List all features for a project
 * POST /api/projects/[projectId]/features - Create a new feature
 */

import { db } from "@/lib/db";
import { features, projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { featureSchema } from "@/lib/validations/feature";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getFeaturesByProjectId } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

/**
 * GET /api/projects/[projectId]/features
 *
 * Retrieves all features for a specific project.
 * Returns 200 OK status with array of features.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing project ID
 * @returns NextResponse with array of features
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

    // Check if project exists
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, id),
    });

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    const allFeatures = await getFeaturesByProjectId(id);

    return NextResponse.json(
      { data: allFeatures } satisfies ApiResponse<typeof allFeatures>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * POST /api/projects/[projectId]/features
 *
 * Creates a new feature for a specific project.
 * Returns 201 Created status with the created feature.
 * Returns 404 if project not found.
 *
 * @param request - NextRequest containing JSON body with feature data
 * @param params - Route parameters containing project ID
 * @returns NextResponse with created feature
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

    // Check if project exists
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, id),
    });

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    // Parse and validate request body
    const body = await parseBody(request, featureSchema);

    // Insert new feature into database
    const [newFeature] = await db
      .insert(features)
      .values({
        name: body.name,
        description: body.description ?? "",
        priority: body.priority,
        status: body.status,
        effortEstimate: body.effortEstimate,
        projectId: id,
        createdAt: new Date(),
      })
      .returning();

    revalidateTag(`project-${id}-features`, "max");
    return NextResponse.json(
      { data: newFeature } satisfies ApiResponse<typeof newFeature>,
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
