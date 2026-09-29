import { useEffect, useState } from "react";
import { getSocket } from "../services/socketService";

export function useChatSocket({ chat, chatUuid, userId, setChat, updateChat }) {
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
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
        }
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

    function handleOnlineUsers(userIds) {
      setOnlineUsers(userIds);
    }

    function handleUserOnline({ userId }) {
      setOnlineUsers((prev) => {
        if (prev.includes(userId)) return prev;

        return [...prev, userId];
      });
    }

    function handleUserOffline({ userId }) {
      setOnlineUsers((prev) => prev.filter((id) => id !== userId));
    }

    function handleConnect() {
      socket.emit("get-online-users");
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
    socket.on("online-users", handleOnlineUsers);
    socket.on("user-online", handleUserOnline);
    socket.on("user-offline", handleUserOffline);
    socket.on("connect", handleConnect);
    socket.on("message-read", handleMessageRead);
    socket.on("message-deleted", handleDeleteMessage);

    socket.emit("get-online-users");

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("user-typing", handleUserTyping);
      socket.off("user-stop-typing", handleUserStopTyping);
      socket.off("online-users", handleOnlineUsers);
      socket.off("user-online", handleUserOnline);
      socket.off("user-offline", handleUserOffline);
      socket.off("message-read", handleMessageRead);
      socket.off("message-deleted", handleDeleteMessage);
      socket.off("connect", handleConnect);
    };
  }, [chatId, chatUuid, userId, setChat, updateChat]);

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
    onlineUsers,
    recipientLastReadAt,
    markAsRead,
  };
}
