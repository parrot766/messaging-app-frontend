import { apiFetch } from "./api";

export async function getMyFriendRequests() {
  const res = await apiFetch("/friend-requests");

  const data = await res.json();

  return data.requests;
}

export async function postSendFriendRequest(friendName) {
  await apiFetch("/friend-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ friendName }),
  });
}

export async function postAcceptFriendRequest(requestId) {
  await apiFetch(`/friend-requests/${requestId}/accept`, {
    method: "POST",
  });
}

export async function postRejectFriendRequest(requestId) {
  await apiFetch(`/friend-requests/${requestId}`, {
    method: "DELETE",
  });
}

export async function getMyFriends() {
  const res = await apiFetch("/friends");

  const data = await res.json();

  return data.friends;
}

export async function deleteFriend(username) {
  await apiFetch(`/friends/${username}`, {
    method: "DELETE",
  });
}
