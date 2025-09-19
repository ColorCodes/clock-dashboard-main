
/* =============================
   Users Endpoints Interfaces
   ============================= */

/**
 * Interface representing the payload for creating a new user.
 */
interface CreateUserPayload {
    ad_username: string; // Active Directory username
    timeclock_username: string; // Username used in the timeclock system
    timeclock_id: number; // Unique identifier for the timeclock
}

/**
 * Interface representing the payload for updating an existing user.
 */
interface UpdateUserPayload {
    id: number; // User ID to update
    ad_username: string;
    timeclock_username: string;
    timeclock_id: number;
}

/* =============================
   Timeclock Logs Endpoints Interfaces
   ============================= */

/**
 * Interface representing the payload for creating a new timeclock log.
 */
interface CreateTimeclockLogPayload {
    user_id: number; // ID of the user associated with the log
    action_type: string; // Action type ("in" or "out")
    action_time: string; // Time of the action (ISO 8601 formatted string)
}

/**
 * Interface representing the payload for updating a timeclock log.
 */
interface UpdateTimeclockLogPayload {
    id: number; // Log ID to update
    action_type: string; // Updated action type ("in" or "out")
    action_time: string; // Updated action time (ISO 8601 formatted string)
}

/* =============================
   Overtime Requests Endpoints Interfaces
   ============================= */

/**
 * Interface representing the payload for creating an overtime request.
 */
interface CreateOvertimeRequestPayload {
    user_id: number; // ID of the user making the request
    reason: string; // Reason for overtime
    overtime_hours: number; // Number of overtime hours requested
}

/**
 * Interface representing the payload for updating an overtime request.
 */
interface UpdateOvertimeRequestPayload {
    id?: number; // Overtime request ID to update
    user_id?: number;
    reason?: string;
    overtime_hours?: number;
    status: string; // Status of the request (e.g., "approved", "pending")
}

// ----------------------------------------------------------------------
// Interfaces
// ----------------------------------------------------------------------

// Common API response interface:
interface ApiResponse<T = unknown> {
    status: number;
    label: string;
    error?: string;
    data?: T;
    meta?: Meta;
}

interface Meta {
    current_page: number;
    per_page: number;
    total: number;
}

// -----------------------------
// User Interfaces
// -----------------------------
// DTOs for creating and updating a user

interface CreateUserPayload {
    ad_username: string;
    timeclock_username: string;
    timeclock_id: number;
}

interface UpdateUserPayload {
    id: number;
    ad_username: string;
    timeclock_username: string;
    timeclock_id: number;
}

// Filtering options for listing/counting users.
interface UserFilters {
    id?: number;
    ad_username?: string;
    timeclock_username?: string;
    timeclock_id?: number;
}

// User response model (derived from your Go UserGorm)
interface User {
    id: number;
    ad_username: string;
    timeclock_username: string;
    created_at: string; // ISO string or formatted date string
    modified_at: string;
    deleted_at?: string | null;
    timeclock_id: number;
}

// -----------------------------
// Timeclock Log Interfaces
// -----------------------------

interface TimeclockLogFilters {
    user_id?: number;
    action_type?: string;
    action_time?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
}

interface TimeclockLog {
    id: number;
    user_id: number;
    action_type: string;
    action_time: string;
    created_at: string;
    updated_at: string;
    deleted_at?: string | null;
}

// -----------------------------
// Overtime Request Interfaces
// -----------------------------
interface CreateOvertimeRequestPayload {
    user_id: number;
    reason: string;
    overtime_hours: number;
}

interface UpdateOvertimeRequestPayload {
    id?: number;
    user_id?: number;
    reason?: string;
    overtime_hours?: number;
    status: string;
}

interface OvertimeRequestGetDTO {
    id: number;
    user_id: number;
    reason: string;
    overtime_hours: number;
    status: string;
    created_at: string; // Formatted, e.g., "MM/DD/YYYY HH:mm"
    ad_username: string;
}

interface OvertimeRequestFilters {
    id?: number;
    user_id?: number;
    reason?: string;
    overtime_hours?: number;
    status?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
}

// -----------------------------
// Push Subscription Interfaces
// -----------------------------
interface KeysDTO {
    p256dh: string;
    auth: string;
}

interface SubscriptionDTO {
    endpoint: string;
    expirationTime?: string;
    keys: KeysDTO;
}

interface SerializablePushSubscription {
  endpoint: string;
  expirationTime: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
}