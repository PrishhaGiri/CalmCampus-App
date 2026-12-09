import { apiRequest } from "./api";
import { getSession, updateSessionUser } from "./auth";

// Retrieve the registered user's profile
export async function getProfile() {
  const session = getSession();

  if (session?.mode === "guest") {
    return null;
  }

  if (!session?.token || !session?.user) {
    throw new Error("Please log in first.");
  }

  const response = await apiRequest("/api/users/me");

  return response.user;
}

// Update the registered user's profile
export async function updateProfile(changes) {
  const session = getSession();

  if (session?.mode === "guest") {
    throw new Error("Guest preferences cannot be saved to an account.");
  }

  if (!session?.token || !session?.user) {
    throw new Error("Please log in first.");
  }

  const response = await apiRequest("/api/users/me", {
    method: "PATCH",
    body: JSON.stringify(changes),
  });

  if (!response.user) {
    throw new Error("Unable to update profile.");
  }

  // Synchronize the locally stored account information
  updateSessionUser(response.user);

  return response.user;
}

// Save wellness goals
export async function updateGoals(goals) {
  return updateProfile({ goals });
}

// Save personal interests
export async function updateInterests(interests) {
  return updateProfile({ interests });
}