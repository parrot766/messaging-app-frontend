import { useEffect, useRef, useState } from "react";
import { getSocket } from "../services/socketService";

export function useTyping(chat) {
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);

  const [content, setContent] = useState("");

  function handleTyping(e) {
    const value = e.target.value;

    setContent(value);

    const socket = getSocket();

    if (!socket || !chat) return;

    if (!isTypingRef.current && value.trim()) {
      socket.emit("typing", {
        chatId: chat.id,
      });

      isTypingRef.current = true;
    }

    clearTimeout(typingTimeoutRef.current);

    if (!value.trim()) {
      socket.emit("stop-typing", {
        chatId: chat.id,
      });

      isTypingRef.current = false;
      return;
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop-typing", {
        chatId: chat.id,
      });

      isTypingRef.current = false;
    }, 1000);
  }

  useEffect(() => {
    return () => {
      clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  function clearContent() {
    setContent("");
  }

  return {
    content,
    clearContent,
    handleTyping,
  };
}
