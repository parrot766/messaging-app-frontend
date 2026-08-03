import { apiFetch } from "./api";

export async function getMyFriendRequests() {
  const res = await apiFetch("/friend-requests");

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.requests;
}

export async function postSendFriendRequest(friendName) {
  const res = await apiFetch("/friend-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ friendName }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }
}

export async function postAcceptFriendRequest(requestId) {
  const res = await apiFetch(`/friend-requests/${requestId}/accept`, {
    method: "POST",
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }
}

export async function postRejectFriendRequest(requestId) {
  const res = await apiFetch(`/friend-requests/${requestId}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }
}

export async function getMyFriends() {
  const res = await apiFetch("/friends");

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.friends;
}

export async function deleteFriend(username) {
  const res = await apiFetch(`/friends/${username}`, {
    method: "DELETE",
  });

  let data = null;
  const contentType = res.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    data = await res.json();
  }

  if (!res.ok) {
    throw data;
  }
}
