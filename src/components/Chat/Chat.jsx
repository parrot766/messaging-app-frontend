import { useEffect, useState, useRef } from "react";
import { getCurrentChat, markChatAsRead } from "../../services/ChatService";
import { useParams, useOutletContext } from "react-router";
import Message from "../Message/Message";
import { useAuth } from "../../context/AuthContext";
import style from "./Chat.module.css";
import { getSocket } from "../../services/socketService";

function Chat() {
  const { user, loading } = useAuth();
  const [sending, setSending] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [chat, setChat] = useState(null);
  const [chatError, setChatError] = useState(null);
  const [sendError, setSendError] = useState(null);
  const [content, setContent] = useState("");
  const { chatUuid } = useParams();
  const messageEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { updateChat, clearUnreadCount } = useOutletContext();
  const [recipientLastReadAt, setRecipientLastReadAt] = useState(null);
  const recipient = chat?.members.find(
    (member) => member.profile.userId !== user.id,
  );
  const recipientIsOnline =
    recipient && onlineUsers.includes(recipient.profile.userId);

  useEffect(() => {
    async function getChat() {
      setLoadingMessages(true);
      setChatError(null);

      try {
        const chat = await getCurrentChat(chatUuid);

        setRecipientLastReadAt(recipient?.lastReadAt ?? null);
        setChat(chat);

        const socket = getSocket();

        socket.emit("mark-read", { chatUuid }, (response) => {
          if (!response.success) {
            console.error(response.error);
          }
        });

        clearUnreadCount(chatUuid);
      } catch (error) {
        setChatError(error.message);
      } finally {
        setLoadingMessages(false);
      }
    }

    getChat();
  }, [chatUuid]);

  useEffect(() => {
    const socket = getSocket();

    if (!socket || !chat) return;

    function handleNewMessage(message) {
      if (message.chatId !== chat.id) return;

      setChat((prev) => ({
        ...prev,
        messages: [...prev.messages, message],
      }));

      updateChat(message);

      if (message.senderId === user.id) return;

      const socket = getSocket();

      socket.emit("mark-read", { chatUuid }, (response) => {
        if (!response.success) {
          console.error(response.error);
        }
      });
    }

    function handleUserTyping() {
      setIsTyping(true);
    }

    function handleUserStopTyping() {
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

    socket.on("new-message", handleNewMessage);
    socket.on("user-typing", handleUserTyping);
    socket.on("user-stop-typing", handleUserStopTyping);
    socket.on("online-users", handleOnlineUsers);
    socket.on("user-online", handleUserOnline);
    socket.on("user-offline", handleUserOffline);
    socket.on("connect", handleConnect);
    socket.on("message-read", handleMessageRead);
    socket.emit("get-online-users");

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("user-typing", handleUserTyping);
      socket.off("user-stop-typing", handleUserStopTyping);
      socket.off("online-users", handleOnlineUsers);
      socket.off("user-online", handleUserOnline);
      socket.off("user-offline", handleUserOffline);
      socket.off("messsage-read", handleMessageRead);
      socket.off("connect", handleConnect);
    };
  }, [chat]);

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

      setContent("");
      setSending(false);
    });
  }

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "instant" });
  }, [chat?.messages, isTyping]);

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

  function handleMessageRead({ userId, lastReadAt }) {
    if (userId === user.id) return;

    setRecipientLastReadAt(lastReadAt);

    console.log("Message read by:", userId);
    console.log("Read at:", lastReadAt);
  }

  useEffect(() => {
    return () => {
      clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style.chat}>
      <div className={style.topBar}>
        {!chat ? (
          "Loading"
        ) : recipient ? (
          <div className={style.chatRecipient}>
            <img src={recipient.profile.avatarUrl} />
            <div>{recipient.profile.username}</div>
            <div>{recipientIsOnline ? "Online" : "Offline"}</div>
          </div>
        ) : (
          <div className={style.chatRecipient}>
            <div>Deleted user</div>
          </div>
        )}
        <div>options</div>
      </div>
      <div className={style.chatMessages}>
        {loadingMessages ? (
          <div>Loading messages...</div>
        ) : chatError ? (
          <div>{chatError}</div>
        ) : (
          <div className={style.messagesWrapper}>
            {chat?.messages.map((message) => (
              <Message
                key={message.id}
                content={message.content}
                createdAt={message.createdAt}
                isOwnMessage={message.senderId === user.id}
                isRead={
                  message.senderId === user.id &&
                  recipientLastReadAt &&
                  new Date(message.createdAt) <= new Date(recipientLastReadAt)
                }
              />
            ))}

            {isTyping && <div>...</div>}

            <div ref={messageEndRef} />
          </div>
        )}
      </div>
      <div className={style.messageInput}>
        {sendError && <p>{sendError}</p>}
        <input
          type="text"
          name="content"
          id="content"
          value={content}
          onChange={handleTyping}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSendMessage();
            }
          }}
        />
        <button
          onClick={handleSendMessage}
          disabled={sending || !content.trim()}
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default Chat;
