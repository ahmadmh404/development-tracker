/**
 * Decisions API Routes for a Feature
 *
 * Handles creation of decisions within a feature.
 * POST /api/features/[featureId]/decisions - Create a new decision
 */

import { db } from "@/lib/db";
import { decisions, features, projects } from "@/lib/db/schema";

import { NextRequest, NextResponse } from "next/server";
import { decisionSchema } from "@/lib/validations/decision";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { revalidateTag } from "next/cache";

/**
 * POST /api/features/[featureId]/decisions
 *
 * Creates a new decision for a specific feature.
 * Returns 201 Created status with the created decision ID.
 * Returns 404 if feature not found.
 *
 * @param request - NextRequest containing JSON body with decision data
 * @param params - Route parameters containing feature ID
 * @returns NextResponse with created decision ID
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
    const body = await parseBody(request, decisionSchema);

    // Insert new decision into database
    const [newDecision] = await db
      .insert(decisions)
      .values({
        text: body.text,
        date: body.date ? new Date(body.date) : new Date(),
        pros: body.pros ?? [],
        cons: body.cons ?? [],
        alternatives: body.alternatives ?? null,
        featureId: id,
        createdAt: new Date(),
      })
      .returning({ id: decisions.id });

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${feature.id}-decisions`, "max");

    return NextResponse.json(
      { data: { id: newDecision.id } } satisfies ApiResponse<{ id: string }>,
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
