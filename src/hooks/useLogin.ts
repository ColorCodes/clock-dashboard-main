import { useState } from "react";
import {
  internalAuthenticate,
  internalAuthorize,
  internalLogout,
} from "@/utils/api-calls/internal";

/**
 * Custom React hook to handle user login, authentication, and permission checks.
 *
 * This hook manages the login form state, handles authentication via `internalAuthenticate`,
 * checks for specific "clock overtime" permissions via `internalAuthorize`, and redirects
 * or displays errors accordingly.
 *
 * @returns An object containing:
 * - `email`: The current email input value.
 * - `setEmail`: Setter for the email input.
 * - `password`: The current password input value.
 * - `setPassword`: Setter for the password input.
 * - `error`: Any error message encountered during login.
 * - `loading`: Boolean indicating if a login request is in progress.
 * - `login`: Function to initiate the login process.
 *
 * @example
 * const { email, setEmail, password, setPassword, error, loading, login } = useLogin();
 */
export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log("Attempting to authenticate with email:", email);

      const result = await internalAuthenticate({ email, password });
      console.log("Authentication result:", result);

      if (result.error || !result.data?.token) {
        setError(result.error || "Login failed");
        return;
      }

      const token = result.data?.token;

      // Check permissions after authentication
      const authorizeResult = await internalAuthorize(token);

      if (authorizeResult.error) {
        setError(
          authorizeResult.message || "Authorization failed. Please try again."
        );
        return;
      }

      if (!authorizeResult.authorized) {
        await internalLogout();
        // If no permission, use internalLogout instead of direct fetch
        await internalLogout();
        setError("You do not have the required permissions.");
      } else {
        // If permission exists, redirect to dashboard
        window.location.href = "/requests";
      }
    } catch (err: unknown) {
      console.error("Error during authentication:", err);

      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    loading,
    login,
  };
}
