/**
 * Search Features API Routes
 *
 * Handles search operations for features only.
 * GET /api/search/features - Search features by name (includes project name)
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { features } from "@/lib/db/schema";
import { sql, desc } from "drizzle-orm";
import type { Feature } from "@/lib/db/schema";
import { handleApiError } from "@/app/api/lib/errors";
import { parseQuery } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { MIN_SEARCH_LENGTH, SEARCH_MAX_RESULTS } from "@/lib/constants";

// Type for feature with project info
type FeatureWithProject = Feature & {
  project: { name: string };
};

/**
 * GET /api/search/features
 *
 * Searches features by name using ILIKE for case-insensitive matching.
 * Includes the associated project name in the response.
 * Returns an empty array if the query is too short (not an error).
 *
 * @param request - NextRequest containing the 'q' query parameter
 * @returns NextResponse with array of matching features with project names
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const query = await parseQuery(request, "q");

    // Return empty array if query is too short (not an error)
    if (query.length < MIN_SEARCH_LENGTH) {
      return NextResponse.json(
        { data: [] } satisfies ApiResponse<FeatureWithProject[]>,
        { status: 200 },
      );
    }

    // Search features by name with ILIKE for case-insensitive matching
    // Include project name via Drizzle relation
    const results = await db.query.features.findMany({
      where: sql`${features.name} ILIKE ${`%${query}%`}`,
      limit: SEARCH_MAX_RESULTS,
      orderBy: [desc(features.createdAt)],
      with: {
        project: {
          columns: { name: true },
        },
      },
    });

    return NextResponse.json(
      { data: results } satisfies ApiResponse<FeatureWithProject[]>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
