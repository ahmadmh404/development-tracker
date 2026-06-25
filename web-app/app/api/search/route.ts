/**
 * Search API Routes
 *
 * Handles search operations across projects and features.
 * GET /api/search - Search both projects and features
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { features, projects } from "@/lib/db/schema";
import { sql, desc } from "drizzle-orm";
import type { Project, Feature } from "@/lib/db/schema";
import { handleApiError } from "@/app/api/lib/errors";
import { parseQuery } from "@/app/api/lib/handlers";
import type { ApiResponse } from "@/app/api/lib/types";
import { MIN_SEARCH_LENGTH, SEARCH_MAX_RESULTS } from "@/lib/constants";

// Type for feature with project info
type FeatureWithProject = Feature & {
  project: { name: string };
};

type SearchResults = {
  projects: Project[];
  features: FeatureWithProject[];
};

/**
 * Searches projects by name using ILIKE for case-insensitive matching.
 *
 * @param query - The search term to match against project names
 * @returns Array of matching projects, limited to SEARCH_MAX_RESULTS
 */
async function searchProjects(query: string): Promise<Project[]> {
  if (!query || query.length < MIN_SEARCH_LENGTH) return [];

  return db.query.projects.findMany({
    where: sql`${projects.name} ILIKE ${`%${query}%`}`,
    limit: SEARCH_MAX_RESULTS,
    orderBy: [desc(projects.lastUpdated)],
  });
}

/**
 * Searches features by name using ILIKE for case-insensitive matching.
 * Includes the associated project name in the response.
 *
 * @param query - The search term to match against feature names
 * @returns Array of matching features with project names, limited to SEARCH_MAX_RESULTS
 */
async function searchFeatures(query: string): Promise<FeatureWithProject[]> {
  if (!query || query.length < MIN_SEARCH_LENGTH) return [];

  return db.query.features.findMany({
    where: sql`${features.name} ILIKE ${`%${query}%`}`,
    limit: SEARCH_MAX_RESULTS,
    orderBy: [desc(features.createdAt)],
    with: {
      project: {
        columns: { name: true },
      },
    },
  });
}

/**
 * GET /api/search
 *
 * Searches across both projects and features in parallel.
 * Returns combined results with projects and features arrays.
 *
 * @param request - NextRequest containing the 'q' query parameter
 * @returns NextResponse with SearchResults containing projects and features
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const query = await parseQuery(request, "q");

    // Return empty results if query is too short (not an error)
    if (query.length < MIN_SEARCH_LENGTH) {
      return NextResponse.json(
        {
          data: { projects: [], features: [] },
        } satisfies ApiResponse<SearchResults>,
        { status: 200 },
      );
    }

    // Execute both searches in parallel for better performance
    const [projectsResults, featuresResults] = await Promise.all([
      searchProjects(query),
      searchFeatures(query),
    ]);

    const results: SearchResults = {
      projects: projectsResults,
      features: featuresResults,
    };

    return NextResponse.json(
      { data: results } satisfies ApiResponse<SearchResults>,
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
