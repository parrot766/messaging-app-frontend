import ApiError from "../errors/ApiError.js";

let logoutHandler = null;

export function setLogoutHandler(handler) {
  logoutHandler = handler;
}

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const isAuthEndpoint =
    endpoint === "/auth/login" || endpoint === "/auth/signup";

  if (response.status === 401 && !isAuthEndpoint) {
    logoutHandler?.();
    throw new Error("UNAUTHORIZED");
  }

  if (!response.ok) {
    const data = await response.json();

    if (Array.isArray(data)) {
      throw new ApiError("Validation failed", response.status, data);
    }

    throw new ApiError(data.error || "Something went wrong", response.status);
  }

  return response;
}
