// utils/api-calls/internal-overtime.ts
import { serializePushSubscription } from "../functions/components";

// ------------------------------
// Interfaces
// ------------------------------

// Push Subscription Interfaces

export interface KeysDTO {
  p256dh: string;
  auth: string;
}

export interface SubscriptionDTO {
  endpoint: string;
  expirationTime?: string;
  keys: KeysDTO;
}

// ------------------------------
// Helper: Check Response
// ------------------------------
async function checkResponse(response: Response): Promise<Response> {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed with status ${response.status} - ${errorText}`);
  }
  return response;
}

// ------------------------------
// Overtime Requests Endpoints
// ------------------------------

/**
 * Retrieves a specific overtime request by its ID.
 *
 * @param id - The ID of the overtime request to fetch.
 * @returns A promise resolving to the overtime request data.
 */
export async function internalGetOvertimeRequest(
  id: number
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(`/api/overtime-request/${id}`, {
      method: "GET",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalGetOvertimeRequest:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Lists overtime requests, optionally filtering by status.
 *
 * @param status - (Optional) A status value to filter overtime requests.
 * @returns A promise resolving to the list of overtime requests.
 */
export async function internalListOvertimeRequests(
  status: string = ""
): Promise<ApiResponse<OvertimeRequestGetDTO[]>> {
  try {
    let url = `/api/overtime-request`;
    if (status) {
      url += `?status=${encodeURIComponent(status)}`;
    }
    const response = await fetch(url, { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalListOvertimeRequests:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Counts overtime requests, optionally filtering by status.
 *
 * @param status - (Optional) A status value to filter the count.
 * @returns A promise resolving to the count of overtime requests.
 */
export async function internalCountOvertimeRequests(
  status: string = ""
): Promise<ApiResponse<number>> {
  try {
    let url = `/api/overtime-request?count=true`;
    if (status) {
      url += `&status=${encodeURIComponent(status)}`;
    }
    const response = await fetch(url, { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalCountOvertimeRequests:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Creates a new overtime request.
 *
 * @param payload - An object containing the overtime request data.
 * @returns A promise resolving to the newly created overtime request.
 */
export async function internalCreateOvertimeRequest(
  payload: CreateOvertimeRequestPayload
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(`/api/overtime-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalCreateOvertimeRequest:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Updates an existing overtime request.
 *
 * @param id - The ID of the overtime request to update.
 * @param payload - An object containing the updated overtime request data.
 * @returns A promise resolving to the updated overtime request.
 */
export async function internalUpdateOvertimeRequest(
  id: number,
  payload: UpdateOvertimeRequestPayload
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(`/api/overtime-request/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalUpdateOvertimeRequest:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Deletes an existing overtime request.
 *
 * @param id - The ID of the overtime request to delete.
 * @returns A promise resolving to the deletion result.
 */
export async function internalDeleteOvertimeRequest(
  id: number
): Promise<ApiResponse<null>> {
  try {
    const response = await fetch(`/api/overtime-request/${id}`, {
      method: "DELETE",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalDeleteOvertimeRequest:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

// ------------------------------
// Push Subscriptions Endpoint
// ------------------------------

/**
 * Subscribes a user to push notifications by sending the
 * PushSubscription data to the backend.
 *
 * @param subscription - A PushSubscription object from the browser.
 * @returns A promise resolving to an API response.
 */
export async function subscribePush(
  subscription: PushSubscription
): Promise<ApiResponse<null>> {
  try {
    const serialized = serializePushSubscription(subscription);

    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(serialized),
    });

    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in subscribePush:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

// ------------------------------
// Authentication DTO
// ------------------------------

export interface AuthenticatePayload {
  email: string;
  password: string;
}

// ------------------------------
// Authentication Endpoints
// ------------------------------

/**
 * Authenticates a user by sending their email and password
 * to the backend and receiving a JWT token in response.
 *
 * @param payload - The user's email and password.
 * @returns A promise resolving to the JWT token.
 */
export async function internalAuthenticate(
  payload: AuthenticatePayload
): Promise<ApiResponse<{ token: string }>> {
  try {
    const response = await fetch(`/api/auth/authenticate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalAuthenticate:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Authorizes a user by validating their Bearer token.
 *
 * @param token - The Bearer token to be authorized.
 * @returns A promise resolving to an authorization response.
 */
export async function internalAuthorize(
  token: string
): Promise<InternalAuthorizeResponse> {
  try {
    const response = await fetch(`/api/auth/authorize`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalAuthorize:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

/**
 * Logs out the current user by sending a POST request
 * to the backend logout endpoint.
 *
 * @returns A promise resolving to a logout response.
 */
export async function internalLogout(): Promise<
  ApiResponse<{ message: string }>
> {
  try {
    const response = await fetch(`/api/auth/logout`, {
      method: "POST",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error in internalLogout:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}
