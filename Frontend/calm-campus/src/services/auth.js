
const SESSION_KEY = "calmcampus_session";

// Save registered user session
export function saveSession(token, user) {
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      mode: "user",
      token,
      user,
    })
  );
}

// Start guest session
export function startGuestSession() {
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      mode: "guest",
      token: null,
      user: null,
    })
  );
}

// Retrieve current session
export function getSession() {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

// Retrieve authentication token
export function getToken() {
  const session = getSession();

  return session?.mode === "user"
    ? session.token || null
    : null;
}

// Retrieve current user
export function getCurrentUser() {
  const session = getSession();

  return session?.mode === "user"
    ? session.user || null
    : null;
}

// Check whether user is a guest
export function isGuest() {
  return getSession()?.mode === "guest";
}

// Check whether user has a registered session
export function isRegisteredUser() {
  const session = getSession();

  return Boolean(
    session?.mode === "user" &&
    session.token &&
    session.user
  );
}

// Check token expiration on the frontend
export function isTokenExpired(token) {
  try {
    const payload = token.split(".")[1];

    if (!payload) return true;

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = JSON.parse(atob(base64));

    return (
      typeof decoded.exp !== "number" ||
      decoded.exp * 1000 <= Date.now()
    );
  } catch {
    return true;
  }
}

// Update locally stored user information
export function updateSessionUser(user) {
  const session = getSession();

  if (session?.mode === "user" && session.token) {
    saveSession(session.token, user);
  }
}

// Clear current session
export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

// Check whether application access is allowed
export function isAuthenticated() {
  const session = getSession();

  if (!session) return false;

  if (session.mode === "guest") {
    return true;
  }

  if (session.mode === "user" && session.token) {
    return !isTokenExpired(session.token);
  }

  return false;
}
