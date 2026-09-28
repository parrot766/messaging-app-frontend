import { useState } from "react";
import { getSocket } from "../services/socketService";

export function useSendMessage(chatUuid, content, clearContent) {
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(null);

  function handleSendMessage() {
    if (!content.trim()) return;

    setSending(true);
    setSendError(null);

    const socket = getSocket();

    socket.emit("send-message", { chatUuid, content }, (response) => {
      if (!response.success) {
        setSendError(response.error);
        setSending(false);
        return;
      }

      clearContent();
      setSending(false);
    });
  }

  return {
    sending,
    sendError,
    handleSendMessage,
  };
}
