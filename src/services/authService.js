import { apiFetch } from "./api";

export async function postLogin(name, password) {
  const res = await apiFetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data;
}

export async function postSignup(email, name, password) {
  const res = await apiFetch("/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data;
}

export async function getMe() {
  const token = localStorage.getItem("token");

  const res = await apiFetch("/auth/me");

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data;
}
