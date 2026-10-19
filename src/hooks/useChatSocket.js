import { useEffect, useState } from "react";
import { getSocket } from "../services/socketService";

export function useChatSocket({
  chat,
  chatUuid,
  userId,
  setChat,
  updateChat,
  clearUnreadCount,
}) {
  const [isTyping, setIsTyping] = useState(false);
  const [recipientLastReadAt, setRecipientLastReadAt] = useState(null);

  const chatId = chat?.id;

  useEffect(() => {
    if (!chat) return;

    const recipient = chat.members.find(
      (member) => member.profile.userId !== userId,
    );

    setRecipientLastReadAt(recipient?.lastReadAt ?? null);
  }, [chat, userId]);

  useEffect(() => {
    const socket = getSocket();

    if (!socket || !chatId) return;

    function handleNewMessage(message) {
      if (message.chatId !== chatId) return;

      setChat((prev) => ({
        ...prev,
        messages: [...prev.messages, message],
      }));

      updateChat(message);

      if (message.senderId === userId) return;

      socket.emit("mark-read", { chatUuid }, (response) => {
        if (!response.success) {
          console.error(response.error);
          return;
        }

        clearUnreadCount(chatUuid);
      });
    }

    function handleUserTyping({ chatId: typingChatId }) {
      if (typingChatId !== chatId) return;

      setIsTyping(true);
    }

    function handleUserStopTyping({ chatId: typingChatId }) {
      if (typingChatId !== chatId) return;

      setIsTyping(false);
    }

    function handleMessageRead({ userId: readerId, lastReadAt }) {
      if (readerId === userId) return;

      setRecipientLastReadAt(lastReadAt);
    }

    function handleDeleteMessage({ messageId }) {
      setChat((prev) => ({
        ...prev,
        messages: prev.messages.filter((message) => message.id !== messageId),
      }));
    }

    socket.on("new-message", handleNewMessage);
    socket.on("user-typing", handleUserTyping);
    socket.on("user-stop-typing", handleUserStopTyping);
    socket.on("message-read", handleMessageRead);
    socket.on("message-deleted", handleDeleteMessage);

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("user-typing", handleUserTyping);
      socket.off("user-stop-typing", handleUserStopTyping);
      socket.off("message-read", handleMessageRead);
      socket.off("message-deleted", handleDeleteMessage);
    };
  }, [chatId, chatUuid, userId, setChat, updateChat, clearUnreadCount]);

  function markAsRead() {
    const socket = getSocket();

    if (!socket || !chatUuid) return;

    socket.emit("mark-read", { chatUuid }, (response) => {
      if (!response.success) {
        console.error(response.error);
      }
    });
  }

  return {
    isTyping,
    recipientLastReadAt,
    markAsRead,
  };
}
