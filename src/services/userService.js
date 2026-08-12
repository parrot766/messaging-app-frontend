import { apiFetch } from "./api";

export async function getMyProfile() {
  const res = await apiFetch("/user/me");

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}

export async function getUserProfile(username) {
  const res = await apiFetch(`/user/${username}`);

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.error);
    error.status = res.status;
    throw error;
  }

  return data;
}

export async function patchMyProfile(updates) {
  const res = await apiFetch("/user/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}

export async function updateMyAvatar(avatar) {
  const formData = new FormData();
  formData.append("avatar", avatar);

  const res = await apiFetch("/user/me/avatar", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}
