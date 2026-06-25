/**
 * API Response Types
 *
 * Standard response interfaces for all API endpoints.
 * These types ensure consistent response formatting across the application.
 */

/**
 * Standard API response interface for all endpoints.
 *
 * @template T - The type of the data payload
 * @property {T} [data] - Successful response payload
 * @property {string} [error] - Error message for failed requests
 * @property {string} [code] - Machine-readable error code for client-side handling
 * @property {unknown[]} [details] - Additional error details (e.g., validation errors)
 */
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  code?: string;
  details?: unknown[];
}

/**
 * Paginated API response interface for list endpoints.
 *
 * Extends ApiResponse with pagination metadata.
 *
 * @template T - The type of items in the data array
 * @property {number} total - Total number of items available
 * @property {number} page - Current page number (1-based)
 * @property {number} pageSize - Number of items per page
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
}
