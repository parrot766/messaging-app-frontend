import { apiFetch } from "./api";

export async function postLogin(name, password) {
  const res = await apiFetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });

  return res.json();
}

export async function postSignup(email, name, password) {
  const res = await apiFetch("/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });

  return res.json();
}

export async function getMe() {
  const res = await apiFetch("/auth/me");

  return res.json();
}
