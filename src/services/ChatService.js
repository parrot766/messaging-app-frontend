export async function getMyChats() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
    mode: "cors",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chats;
}

export async function getCurrentChat(chatUuid) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/chat/${chatUuid}`, {
    mode: "cors",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat;
}

export async function getChatMessages(chatUuid) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/chat/${chatUuid}`, {
    mode: "cors",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat.messages;
}

export async function openChat(memberName) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
    mode: "cors",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ memberName }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat;
}

export async function sendMessage(chatUuid, content) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${import.meta.env.VITE_API_URL}/message`, {
    mode: "cors",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ chatUuid, content }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.message;
}
