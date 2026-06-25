/**
 * Single Decision API Routes
 *
 * Handles CRUD operations for a single decision resource.
 * GET /api/decisions/[id] - Get a single decision
 * PUT /api/decisions/[id] - Update a decision
 * DELETE /api/decisions/[id] - Delete a decision
 */

import { NextRequest, NextResponse } from "next/server";
import { decisionSchema } from "@/lib/validations/decision";
import { decisions, projects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ApiError, handleApiError } from "@/app/api/lib/errors";
import { parseBody } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { getDecisionById } from "@/lib/db/queries";
import { revalidateTag } from "next/cache";
import { db } from "@/lib/db";

/**
 * GET /api/decisions/[id]
 *
 * Retrieves a single decision by ID with nested feature information.
 * Returns 200 OK status with decision data.
 * Returns 404 if decision not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing decision ID
 * @returns NextResponse with decision data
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

    const decision = await getDecisionById(id);

    if (!decision) {
      throw new ApiError(404, "Decision not found");
    }

    return NextResponse.json(
      { data: decision } satisfies ApiResponse<typeof decision>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * PUT /api/decisions/[id]
 *
 * Updates a decision with partial data.
 * Returns 200 OK status with success indicator.
 * Returns 404 if decision not found.
 *
 * @param request - NextRequest containing JSON body with partial decision data
 * @param params - Route parameters containing decision ID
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

    // Check if decision exists
    const existingDecision = await getDecisionById(id);
    if (!existingDecision) {
      throw new ApiError(404, "Decision not found");
    }

    // Parse and validate partial update data
    const body = await parseBody(request, decisionSchema.partial());

    // Update decision with new data
    await db
      .update(decisions)
      .set({
        ...body,
        date: body.date ? new Date(body.date) : undefined,
      })
      .where(eq(decisions.id, id));

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, existingDecision.feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${existingDecision.featureId}-tasks`, "max");

    return NextResponse.json(
      { data: { success: true } } satisfies ApiResponse<{ success: boolean }>,
      { status: 200 },
    );
  } catch (error) {
    console.log("update decision ", error);
    return handleApiError(error);
  }
}

/**
 * DELETE /api/decisions/[id]
 *
 * Deletes a decision.
 * Returns 200 OK status with success indicator.
 * Returns 404 if decision not found.
 *
 * @param request - NextRequest object
 * @param params - Route parameters containing decision ID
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

    // Check if decision exists
    const existingDecision = await getDecisionById(id);
    if (!existingDecision) {
      throw new ApiError(404, "Decision not found");
    }

    // Delete decision (cascade will delete related data)
    await db.delete(decisions).where(eq(decisions.id, id));

    // Update project's lastUpdated timestamp
    await db
      .update(projects)
      .set({ lastUpdated: new Date() })
      .where(eq(projects.id, existingDecision.feature.projectId));

    // Revalidate cache tags
    revalidateTag(`feature-${existingDecision.featureId}-tasks`, "max");

    return NextResponse.json(
      { data: { success: true } } satisfies ApiResponse<{ success: boolean }>,
      { status: 200 },
    );
  } catch (error) {
    console.log("delete decision error: ", error);
    return handleApiError(error);
  }
}
