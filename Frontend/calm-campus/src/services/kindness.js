
// src/services/kindness.js

import { apiRequest } from "./api";
import { getSession } from "./auth";

export async function saveKindness({
  kindnessType,
  shareMethod,
  checkInId = null,
  completionId,
}) {
  const session = getSession();

  if (session?.mode === "guest") {
    return {
      saved: false,
      guest: true,
    };
  }

  if (!session?.token || session.mode !== "user") {
    throw new Error("Please log in to continue.");
  }

  const response = await apiRequest("/api/kindness", {
    method: "POST",
    body: JSON.stringify({
      kindnessType,
      shareMethod,
      checkInId,
      completionId,
    }),
  });

  return {
    saved: true,
    kindness: response.kindness,
  };
}

export async function getMyKindness() {
  const session = getSession();

  if (session?.mode === "guest") {
    return [];
  }

  const response = await apiRequest("/api/kindness/mine", {
    method: "GET",
  });

  return response.kindness || [];
}
