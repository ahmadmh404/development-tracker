/**
 * API Error Handling Utilities
 *
 * Provides error classes and handlers for consistent API error responses.
 */

import { NextResponse } from "next/server";
import { ZodError } from "zod";

/**
 * Custom error class for API-specific errors.
 *
 * Extends the native Error class with HTTP status code and optional error code.
 * Used to throw typed errors that can be caught and handled consistently.
 *
 * @example
 * ```typescript
 * throw new ApiError(404, "Project not found", "PROJECT_NOT_FOUND");
 * ```
 */
export class ApiError extends Error {
  /**
   * Creates an instance of ApiError.
   *
   * @param statusCode - HTTP status code (e.g., 400, 404, 500)
   * @param message - Human-readable error message
   * @param code - Optional machine-readable error code for client-side handling
   */
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Handles API errors and returns a consistent Response object.
 *
 * Processes three error types in order:
 * 1. ApiError: Returns JSON with error message and optional code
 * 2. ZodError: Returns 400 with validation details
 * 3. Unexpected errors: Returns 500 with generic message (logs details server-side)
 *
 * @param error - The error to handle
 * @returns Response object with appropriate status code and JSON body
 *
 * @example
 * ```typescript
 * try {
 *   // ... API logic
 * } catch (error) {
 *   return handleApiError(error);
 * }
 * ```
 */
export function handleApiError(error: unknown): NextResponse {
  // Handle ApiError instances
  if (error instanceof ApiError) {
    const body: { error: string; code?: string } = {
      error: error.message,
    };
    if (error.code) {
      body.code = error.code;
    }
    return NextResponse.json(body, { status: error.statusCode });
  }

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: error.message,
      },
      { status: 400 },
    );
  }

  // Handle unexpected errors
  console.error("Unexpected API error:", error);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
