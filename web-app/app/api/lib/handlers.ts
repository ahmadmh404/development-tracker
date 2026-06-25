/**
 * API Request Handler Utilities
 *
 * Provides functions for parsing and validating API request data.
 */

import { NextRequest } from "next/server";
import { z } from "zod";
import { ApiError } from "./errors";

/**
 * Parses and validates JSON request body against a Zod schema.
 *
 * @template T - The type of the validated data
 * @param request - The NextRequest object containing the JSON body
 * @param schema - The Zod schema to validate against
 * @returns Promise resolving to the validated data
 * @throws {ApiError} When JSON parsing fails or body is invalid
 * @throws {ZodError} When schema validation fails (re-thrown for caller to handle)
 *
 * @example
 * ```typescript
 * const body = await parseBody(request, projectSchema);
 * // body is typed and validated
 * ```
 */
export async function parseBody<T>(
  request: NextRequest,
  schema: z.ZodSchema<T>,
): Promise<T> {
  try {
    const data = await request.json();
    return schema.parse(data);
  } catch (error) {
    // Re-throw ZodError for caller to handle
    if (error instanceof z.ZodError) {
      throw error;
    }
    // Convert other errors to ApiError
    throw new ApiError(400, "Invalid JSON body");
  }
}

/**
 * Extracts a query parameter from the request URL.
 *
 * @param request - The NextRequest object containing the query parameters
 * @param param - The name of the query parameter to extract
 * @returns Promise resolving to the parameter value as a string
 * @throws {ApiError} When the parameter is missing or empty
 *
 * @example
 * ```typescript
 * const page = await parseQuery(request, "page");
 * // page is a string like "1"
 * ```
 */
export async function parseQuery(
  request: NextRequest,
  param: string,
): Promise<string> {
  const value = request.nextUrl.searchParams.get(param);
  if (!value || value.trim() === "") {
    throw new ApiError(400, `Missing required query parameter: ${param}`);
  }
  return value;
}

/**
 * Extracts a path parameter from a URL pathname.
 *
 * Splits the pathname by '/' and filters empty segments.
 * Returns the segment at the specified index.
 *
 * @param pathname - The URL pathname to extract from
 * @param index - The 0-based index of the segment to extract
 * @returns The path parameter as a string
 * @throws {ApiError} When the segment at the specified index is undefined
 *
 * @example
 * ```typescript
 * // For pathname "/api/projects/proj-1"
 * const projectId = getParamFromPath(pathname, 2);
 * // projectId is "proj-1"
 * ```
 */
export function getParamFromPath(pathname: string, index: number): string {
  const segments = pathname.split("/").filter((segment) => segment !== "");
  const value = segments[index];
  if (value === undefined) {
    throw new ApiError(400, "Missing required path parameter");
  }
  return value;
}
