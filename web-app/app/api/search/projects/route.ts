/**
 * Search Projects API Routes
 *
 * Handles search operations for projects only.
 * GET /api/search/projects - Search projects by name
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { sql, desc } from "drizzle-orm";
import type { Project } from "@/lib/db/schema";
import { handleApiError } from "@/app/api/lib/errors";
import { parseQuery } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { MIN_SEARCH_LENGTH, SEARCH_MAX_RESULTS } from "@/lib/constants";

/**
 * GET /api/search/projects
 *
 * Searches projects by name using ILIKE for case-insensitive matching.
 * Returns an empty array if the query is too short (not an error).
 *
 * @param request - NextRequest containing the 'q' query parameter
 * @returns NextResponse with array of matching projects
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const query = await parseQuery(request, "q");

    // Return empty array if query is too short (not an error)
    if (query.length < MIN_SEARCH_LENGTH) {
      return NextResponse.json(
        { data: [] } satisfies ApiResponse<Project[]>,
        { status: 200 },
      );
    }

    // Search projects by name with ILIKE for case-insensitive matching
    const results = await db.query.projects.findMany({
      where: sql`${projects.name} ILIKE ${`%${query}%`}`,
      limit: SEARCH_MAX_RESULTS,
      orderBy: [desc(projects.lastUpdated)],
    });

    return NextResponse.json(
      { data: results } satisfies ApiResponse<Project[]>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
