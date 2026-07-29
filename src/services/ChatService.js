import { apiFetch } from "./api";

export async function getMyChats() {
  const res = await apiFetch("/chat");

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chats;
}

export async function getCurrentChat(chatUuid) {
  const res = await apiFetch(`/chat/${chatUuid}`);

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat;
}

export async function getChatMessages(chatUuid) {
  const res = await apiFetch(`/chat/${chatUuid}`);

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat.messages;
}

export async function openChat(memberName) {
  const res = await apiFetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ memberName }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.chat;
}

export async function sendMessage(chatUuid, content) {
  const res = await apiFetch("/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chatUuid, content }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data.message;
}
