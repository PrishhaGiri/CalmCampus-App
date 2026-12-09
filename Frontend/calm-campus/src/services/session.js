import { apiRequest } from "./api";
import { getSession } from "./auth";

export async function saveSession({
  checkInId = null,
  feeling = null,
  completionId,
}) {
  const session = getSession();

  if (session?.mode === "guest") {
    return {
      saved: false,
      guest: true,
    };
  }

  if (
    session?.mode !== "user" ||
    !session?.token
  ) {
    throw new Error(
      "Please log in to save your wellness session."
    );
  }

  const response = await apiRequest(
    "/api/sessions",
    {
      method: "POST",
      body: JSON.stringify({
        checkInId,
        feeling,
        completionId,
      }),
    }
  );

  return {
    saved: true,
    session: response.session,
  };
}

export async function getMySessions() {
  const session = getSession();

  if (session?.mode === "guest") {
    return [];
  }

  const response = await apiRequest(
    "/api/sessions/mine"
  );

  return response.sessions || [];
}