export async function getMyFriendRequests() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/friend-requests`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.requests;
}

export async function postAcceptFriendRequest(requestId) {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/friend-requests/${requestId}/accept`,
    {
      headers: { Authorization: `Bearer ${token}` },
      method: "POST",
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }
}

export async function postRejectFriendRequest(requestId) {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/friend-requests/${requestId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      method: "DELETE",
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }
}

export async function getMyFriends() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/friends`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.friends;
}

export async function deleteFriend(username) {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/friends/${username}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      method: "DELETE",
    },
  );

  let data = null;
  const contentType = res.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    data = await res.json();
  }

  if (!res.ok) {
    throw data;
  }
}
