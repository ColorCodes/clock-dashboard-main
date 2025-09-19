// utils/api-calls/external.ts

// ----------------------------------------------------------------------
// BASE_URL and Helper Function
// ----------------------------------------------------------------------
const BASE_URL =
  process.env.CALIFORNIA_CLOCK_BACKEND_URL || "http://localhost:4001";
// ----------------------------------------------------------------------
// AUTH_URL is used for authentication purposes
// ----------------------------------------------------------------------
const AUTH_URL = process.env.AUTH_URL || "http://localhost:4001";

async function checkResponse(response: Response): Promise<Response> {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed with status ${response.status} - ${errorText}`);
  }
  return response;
}

// ----------------------------------------------------------------------
// Users Endpoints
// ----------------------------------------------------------------------
export async function externalCreateUser(
  payload: CreateUserPayload
): Promise<ApiResponse<User>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error creating user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalGetUser(
  userId: number
): Promise<ApiResponse<User>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/users/${userId}`, {
      method: "GET",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error fetching user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalListUsers(
  query: UserFilters
): Promise<ApiResponse<User[]>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/users`);
    Object.keys(query).forEach((key) => {
      const value = query[key as keyof UserFilters];
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error listing users:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalUpdateUser(
  userId: number,
  payload: UpdateUserPayload
): Promise<ApiResponse<User>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error updating user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalDeleteUser(
  userId: number
): Promise<ApiResponse<null>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/users/${userId}`, {
      method: "DELETE",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error deleting user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalCountUsers(
  query: UserFilters
): Promise<ApiResponse<number>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/users-count`);
    Object.keys(query).forEach((key) => {
      const value = query[key as keyof UserFilters];
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error counting users:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

// ----------------------------------------------------------------------
// Timeclock Logs Endpoints
// ----------------------------------------------------------------------
export async function externalCreateTimeclockLog(
  payload: CreateTimeclockLogPayload
): Promise<ApiResponse<TimeclockLog>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error creating timeclock log:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalGetTimeclockLog(
  logId: number
): Promise<ApiResponse<TimeclockLog>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/logs/${logId}`, {
      method: "GET",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error fetching timeclock log:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalListTimeclockLogs(
  query?: TimeclockLogFilters
): Promise<ApiResponse<TimeclockLog[]>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/logs`);
    if (query) {
      Object.keys(query).forEach((key) => {
        const value = query[key as keyof TimeclockLogFilters];
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error listing timeclock logs:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalUpdateTimeclockLog(
  logId: number,
  payload: UpdateTimeclockLogPayload
): Promise<ApiResponse<TimeclockLog>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/logs/${logId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error updating timeclock log:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalDeleteTimeclockLog(
  logId: number
): Promise<ApiResponse<null>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/logs/${logId}`, {
      method: "DELETE",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error deleting timeclock log:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalCountTimeclockLogs(
  query?: TimeclockLogFilters
): Promise<ApiResponse<number>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/logs-count`);
    if (query) {
      Object.keys(query).forEach((key) => {
        const value = query[key as keyof TimeclockLogFilters];
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error counting timeclock logs:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalGetTimeclockLogsByUser(
  userId: number,
  page: number,
  limit: number
): Promise<ApiResponse<TimeclockLog[]>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/logs/user/${userId}`);
    url.searchParams.append("limit", String(limit));
    url.searchParams.append("page", String(page));
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error fetching timeclock logs by user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

// ----------------------------------------------------------------------
// Overtime Requests Endpoints
// ----------------------------------------------------------------------
export async function externalCreateOvertimeRequest(
  payload: CreateOvertimeRequestPayload
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/overtime`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error creating overtime request:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalGetOvertimeRequest(
  requestId: number
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(
      `${BASE_URL}/timeclock/overtime/${requestId}`,
      {
        method: "GET",
      }
    );
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error fetching overtime request:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalListOvertimeRequests(
  query: OvertimeRequestFilters
): Promise<ApiResponse<OvertimeRequestGetDTO[]>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/overtime`);
    Object.keys(query).forEach((key) => {
      const value = query[key as keyof OvertimeRequestFilters];
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error listing overtime requests:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalUpdateOvertimeRequest(
  requestId: number,
  payload: UpdateOvertimeRequestPayload
): Promise<ApiResponse<OvertimeRequestGetDTO>> {
  try {
    const response = await fetch(
      `${BASE_URL}/timeclock/overtime/${requestId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error updating overtime request:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalDeleteOvertimeRequest(
  requestId: number
): Promise<ApiResponse<null>> {
  try {
    const response = await fetch(
      `${BASE_URL}/timeclock/overtime/${requestId}`,
      {
        method: "DELETE",
      }
    );
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error deleting overtime request:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalCountOvertimeRequests(query: {
  status: string;
}): Promise<ApiResponse<number>> {
  try {
    const url = new URL(`${BASE_URL}/timeclock/overtime-count`);
    Object.keys(query).forEach((key) => {
      url.searchParams.append(key, query[key as keyof typeof query]);
    });
    const response = await fetch(url.toString(), { method: "GET" });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error counting overtime requests:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

// ----------------------------------------------------------------------
// Push Subscriptions Endpoints
// ----------------------------------------------------------------------
export async function externalSaveSubscription(
  dto: SubscriptionDTO
): Promise<ApiResponse<null>> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/subscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error saving subscription:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalNotifyAllSubscriptions(): Promise<
  ApiResponse<null>
> {
  try {
    const response = await fetch(`${BASE_URL}/timeclock/subscriptions/notify`, {
      method: "POST",
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error notifying all subscriptions:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalAuthenticate(
  email: string,
  password: string
): Promise<AuthenticateResponse> {
  try {
    const response = await fetch(`${AUTH_URL}/authenticate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error authenticating user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}

export async function externalAuthorize(
  token: string
): Promise<AuthorizeResponse> {
  try {
    const response = await fetch(`${AUTH_URL}/authorize/user`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    await checkResponse(response);
    return await response.json();
  } catch (error: unknown) {
    console.error(
      "Error authorizing user:",
      error instanceof Error ? error.message : error
    );
    throw error;
  }
}
