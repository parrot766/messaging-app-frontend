export async function postLogin(name, password) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    mode: "cors",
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
  const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/signup`, {
    mode: "cors",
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
