export async function getMyProfile() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/user/me`, {
    mode: "cors",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}

export async function patchMyProfile(updates) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/user/me`, {
    mode: "cors",
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}

export async function updateMyAvatar(avatar) {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("avatar", avatar);

  const res = await fetch(`${import.meta.env.VITE_API_URL}/user/me/avatar`, {
    mode: "cors",
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.user;
}
