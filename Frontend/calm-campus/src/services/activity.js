import { apiRequest } from "./api";
import { getSession } from "./auth";

export async function saveActivity({
  activity,
  mood = null,
  checkInId = null,
  durationSeconds = null,
  completionId,
}) {
  const session = getSession();

  // Guests do not save personal activity data
  if (session?.mode === "guest") {
    return {
      saved: false,
      guest: true,
    };
  }

  if (
    session?.mode !== "user" ||
    !session.token
  ) {
    throw new Error("Please log in again.");
  }

  const response = await apiRequest(
    "/api/activities",
    {
      method: "POST",
      body: JSON.stringify({
        activity,
        mood,
        checkInId,
        durationSeconds,
        completionId,
      }),
    }
  );

  return {
    saved: true,
    activity: response.activity,
  };
}

export async function getMyActivities() {
  const session = getSession();

  if (session?.mode === "guest") {
    return [];
  }

  if (
    session?.mode !== "user" ||
    !session.token
  ) {
    throw new Error("Please log in again.");
  }

  const response = await apiRequest(
    "/api/activities/mine"
  );

  return response.activities || [];
}