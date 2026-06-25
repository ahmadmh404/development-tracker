/**
 * Feature Name API Route
 *
 * Handles updating the name of a feature.
 * PATCH /api/features/[id]/name - Update feature name only
 */

import { db } from "@/lib/db";
import { features } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getFeatureById } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";

// Schema for name-only update
const featureNameSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
});

/**
 * PATCH /api/features/[id]/name
 *
 * Updates only the name field of a feature.
 * Returns 200 OK status with updated feature data.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest containing JSON body with name field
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

    // Parse and validate name field
    const body = await parseBody(request, featureNameSchema);

    // Update only the name field and set updatedAt to current timestamp
    const [updatedFeature] = await db
      .update(features)
      .set({ name: body.name })
      .where(eq(features.id, id))
      .returning({
        projectId: features.projectId,
      });

    if (!updatedFeature) {
      throw new ApiError(500, "Internal Server Error");
    }

    // revalidate boh project and specific project cache.
    revalidateTag("projects", "max");
    revalidateTag(`project-${updatedFeature.projectId}`, "max");

    return NextResponse.json(
      { data: updatedFeature } satisfies ApiResponse<typeof updatedFeature>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
