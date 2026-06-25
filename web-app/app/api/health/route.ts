/**
 * Health Check API Endpoint
 *
 * Provides a simple health check endpoint for monitoring and load balancer health checks.
 * Returns 200 OK with status and timestamp when the service is healthy.
 */

import { NextResponse } from "next/server";

/**
 * GET handler for health check endpoint.
 *
 * Returns a 200 OK response with status and timestamp.
 * No authentication required. No database queries.
 * Used for monitoring and load balancer health checks.
 *
 * @returns Promise resolving to NextResponse with health status
 *
 * @example
 * ```typescript
 * // Response format:
 * // {
 * //   "status": "ok",
 * //   "timestamp": "2026-03-26T18:32:06.088Z"
 * // }
 * ```
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
