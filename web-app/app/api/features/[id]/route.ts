/**
 * Single Feature API Routes
 *
 * Handles CRUD operations for a single feature resource.
 * GET /api/features/[id] - Get a single feature
 * PATCH /api/features/[id] - Update a feature
 * DELETE /api/features/[id] - Delete a feature
 */

import { db } from "@/lib/db";
import { features } from "@/lib/db/schema";
import { NextRequest, NextResponse } from "next/server";
import { featureSchema } from "@/lib/validations/feature";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getFeatureById } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

/**
 * GET /api/features/[id]
 *
 * Retrieves a single feature by ID with nested decisions and tasks.
 * Returns 200 OK status with feature data.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing feature ID
 * @returns NextResponse with feature data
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

    const feature = await getFeatureById(id);

    if (!feature) {
      throw new ApiError(404, "Feature not found");
    }

    return NextResponse.json(
      { data: feature } satisfies ApiResponse<typeof feature>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * PATCH /api/features/[id]
 *
 * Updates a feature with partial data.
 * Returns 200 OK status with updated feature data.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest containing JSON body with partial feature data
 * @param params - Route parameters containing feature ID
 * @returns NextResponse with updated feature data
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

    // Check if feature exists
    const existingFeature = await getFeatureById(id);
    if (!existingFeature) {
      throw new ApiError(404, "Feature not found");
    }

    // Parse and validate partial update data
    const body = await parseBody(request, featureSchema.partial());

    // Update feature with new data and set updatedAt to current timestamp
    const [updatedFeature] = await db
      .update(features)
      .set({ ...body })
      .where(eq(features.id, id))
      .returning();

    revalidateTag(`project-${existingFeature.projectId}-features`, "max");

    return NextResponse.json(
      { data: updatedFeature } satisfies ApiResponse<typeof updatedFeature>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * DELETE /api/features/[id]
 *
 * Deletes a feature and all related tasks and decisions (cascade).
 * Returns 200 OK status with success message.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing feature ID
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

    // Check if feature exists
    const existingFeature = await getFeatureById(id);
    if (!existingFeature) {
      throw new ApiError(404, "Feature not found");
    }

    // Delete feature (cascade will delete related tasks and decisions)
    await db.delete(features).where(eq(features.id, id));

    revalidateTag(`project-${existingFeature.projectId}-features`, "max");

    return NextResponse.json(
      {
        data: { message: "Feature deleted successfully" },
      } satisfies ApiResponse<{ message: string }>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
