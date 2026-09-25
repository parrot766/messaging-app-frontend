import { useEffect, useState, useRef } from "react";
import { getCurrentChat } from "../../services/ChatService";
import { useParams, useOutletContext } from "react-router";
import Message from "../Message/Message";
import { useAuth } from "../../context/AuthContext";
import style from "./Chat.module.css";
import { getSocket } from "../../services/socketService";
import { useChatSocket } from "../../hooks/useChatSocket";
import { useTyping } from "../../hooks/useTyping";

function Chat() {
  const { user, loading } = useAuth();
  const [sending, setSending] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [chat, setChat] = useState(null);
  const [chatError, setChatError] = useState(null);
  const [sendError, setSendError] = useState(null);
  const { chatUuid } = useParams();
  const messageEndRef = useRef(null);
  const { updateChat, clearUnreadCount } = useOutletContext();
  const { content, setContent, handleTyping } = useTyping(chat);
  const { isTyping, onlineUsers, recipientLastReadAt } = useChatSocket({
    chat,
    chatUuid,
    userId: user.id,
    setChat,
    updateChat,
  });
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
