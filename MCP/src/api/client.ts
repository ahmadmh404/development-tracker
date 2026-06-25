const baseUrl = process.env.API_BASE_URL!;
/**
 * API Client Utility
 *
 * Provides a generic, type-safe client for making API requests to Next.js API routes.
 * Handles JSON serialization/deserialization and consistent error handling.
 */

import type { ApiResponse } from "./types";

/**
 * Custom error class for API client errors.
 *
 * Extends the native Error class with HTTP status code and optional error code.
 * Used to represent errors returned by the API.
 *
 * @example
 * ```typescript
 * throw new ApiClientError(404, "Project not found", "PROJECT_NOT_FOUND");
 * ```
 */
export class ApiClientError extends Error {
  /**
   * Creates an instance of ApiClientError.
   *
   * @param statusCode - HTTP status code (e.g., 400, 404, 500)
   * @param message - Human-readable error message
   * @param code - Optional machine-readable error code for client-side handling
   * @param details - Optional additional error details (e.g., validation errors)
   */
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
    public details?: unknown[],
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

/**
 * Options for the apiCall function.
 *
 * Extends the native RequestInit interface with a typed body property.
 *
 * @template TBody - The type of the request body
 */
export interface ApiCallOptions<TBody = unknown> extends Omit<
  RequestInit,
  "body"
> {
  /** Request body to be JSON-serialized */
  body?: TBody;
}

/**
 * Makes a type-safe API request to a Next.js API route.
 *
 * Handles JSON serialization/deserialization and consistent error handling.
 * Returns the `data` property from the API response.
 *
 * @template TResponse - The expected type of the response data
 * @template TBody - The type of the request body (optional)
 * @param url - The API endpoint URL (e.g., "/api/projects")
 * @param options - Request options including method, headers, and body
 * @returns Promise resolving to the typed response data
 * @throws {ApiClientError} When the API returns an error response
 *
 * @example
 * ```typescript
 * // GET request
 * const projects = await apiCall<Project[]>("/api/projects");
 *
 * // POST request with body
 * const newProject = await apiCall<Project, CreateProjectInput>(
 *   "/api/projects",
 *   { method: "POST", body: { name: "New Project" } }
 * );
 *
 * // PATCH request
 * await apiCall("/api/projects/proj-1", {
 *   method: "PATCH",
 *   body: { status: "In Progress" }
 * });
 *
 * // DELETE request
 * await apiCall("/api/projects/proj-1", { method: "DELETE" });
 * ```
 */
export async function apiCall<TResponse, TBody = unknown>(
  url: string,
  options?: ApiCallOptions<TBody>,
): Promise<TResponse> {
  const fullURL = `${baseUrl}${url}`;
  const { body, headers, ...restOptions } = options ?? {};

  const response = await fetch(fullURL, {
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    ...restOptions,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const result: ApiResponse<TResponse> =
    (await response.json()) as ApiResponse<TResponse>;

  if (!response.ok) {
    throw new ApiClientError(
      response.status,
      result.error ?? "API request failed",
      result.code,
      result.details,
    );
  }

  return result.data as TResponse;
}

/**
 * Convenience function for GET requests.
 *
 * @template TResponse - The expected type of the response data
 * @param url - The API endpoint URL
 * @param options - Optional request options (headers, etc.)
 * @returns Promise resolving to the typed response data
 *
 * @example
 * ```typescript
 * const projects = await apiGet<Project[]>("/api/projects");
 * ```
 */
export async function apiGet<TResponse>(
  url: string,
  options?: Omit<ApiCallOptions, "method" | "body">,
): Promise<TResponse> {
  return apiCall<TResponse>(url, { ...options, method: "GET" });
}

/**
 * Convenience function for POST requests.
 *
 * @template TResponse - The expected type of the response data
 * @template TBody - The type of the request body
 * @param url - The API endpoint URL
 * @param body - The request body to be JSON-serialized
 * @param options - Optional request options (headers, etc.)
 * @returns Promise resolving to the typed response data
 *
 * @example
 * ```typescript
 * const newProject = await apiPost<Project, CreateProjectInput>(
 *   "/api/projects",
 *   { name: "New Project" }
 * );
 * ```
 */
export async function apiPost<TResponse, TBody = unknown>(
  url: string,
  body: TBody,
  options?: Omit<ApiCallOptions<TBody>, "method" | "body">,
): Promise<TResponse> {
  return apiCall<TResponse, TBody>(url, { ...options, method: "POST", body });
}

/**
 * Convenience function for PATCH requests.
 *
 * @template TResponse - The expected type of the response data
 * @template TBody - The type of the request body
 * @param url - The API endpoint URL
 * @param body - The request body to be JSON-serialized
 * @param options - Optional request options (headers, etc.)
 * @returns Promise resolving to the typed response data
 *
 * @example
 * ```typescript
 * await apiPatch("/api/projects/proj-1", { status: "In Progress" });
 * ```
 */
export async function apiPatch<TResponse = void, TBody = unknown>(
  url: string,
  body: TBody,
  options?: Omit<ApiCallOptions<TBody>, "method" | "body">,
): Promise<TResponse> {
  return apiCall<TResponse, TBody>(url, { ...options, method: "PATCH", body });
}

/**
 * Convenience function for PUT requests.
 *
 * @template TResponse - The expected type of the response data
 * @template TBody - The type of the request body
 * @param url - The API endpoint URL
 * @param body - The request body to be JSON-serialized
 * @param options - Optional request options (headers, etc.)
 * @returns Promise resolving to the typed response data
 *
 * @example
 * ```typescript
 * const updatedTask = await apiPut<Task, UpdateTaskInput>(
 *   "/api/tasks/task-1",
 *   { status: "Completed" }
 * );
 * ```
 */
export async function apiPut<TResponse, TBody = unknown>(
  url: string,
  body: TBody,
  options?: Omit<ApiCallOptions<TBody>, "method" | "body">,
): Promise<TResponse> {
  return apiCall<TResponse, TBody>(url, { ...options, method: "PUT", body });
}

/**
 * Convenience function for DELETE requests.
 *
 * @template TResponse - The expected type of the response data (defaults to void)
 * @param url - The API endpoint URL
 * @param options - Optional request options (headers, etc.)
 * @returns Promise resolving to the typed response data
 *
 * @example
 * ```typescript
 * await apiDelete("/api/projects/proj-1");
 * ```
 */
export async function apiDelete<TResponse = void>(
  url: string,
  options?: Omit<ApiCallOptions, "method" | "body">,
): Promise<TResponse> {
  return apiCall<TResponse>(url, { ...options, method: "DELETE" });
}
