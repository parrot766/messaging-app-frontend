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
  const { updateChat, clearUnreadCount } = useOutletContext();
  const recipient = chat?.members.find(
    (member) => member.profile.userId !== user.id,
  );

  useEffect(() => {
    async function getChat() {
      setLoadingMessages(true);
      setChatError(null);

      try {
        const chat = await getCurrentChat(chatUuid);
        setChat(chat);

        await markChatAsRead(chatUuid);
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
    }

    socket.on("new-message", handleNewMessage);

    return () => {
      socket.off("new-message", handleNewMessage);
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
  }, [chat?.messages]);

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
              />
            ))}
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
          onChange={(e) => setContent(e.target.value)}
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
