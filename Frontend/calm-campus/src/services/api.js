
import { getToken, clearSession } from "./auth";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

export async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const headers = new Headers(options.headers || {});

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  const isPublicAuthEndpoint =
    endpoint === "/api/users/login" ||
    endpoint === "/api/users/signup";

  // Handle expired or invalid authentication tokens
  if (
    response.status === 401 &&
    token &&
    !isPublicAuthEndpoint
  ) {
    clearSession();

    window.location.replace("/login");

    throw new Error(
      "Your session has expired. Please log in again."
    );
  }

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.error ||
      "Something went wrong. Please try again."
    );
  }

  return data;
}

