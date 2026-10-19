import { useEffect, useState, useRef } from "react";
import { useParams, useOutletContext } from "react-router";
import { getCurrentChat } from "../../services/ChatService";
import { useAuth } from "../../context/AuthContext";
import { useChatSocket } from "../../hooks/useChatSocket";
import { useTyping } from "../../hooks/useTyping";
import { useSendMessage } from "../../hooks/useSendMessage";
import { useSocket } from "../../context/SocketContext";
import ChatHeader from "../ChatHeader/ChatHeader";
import MessageList from "../MessageList/MessageList";
import MessageInput from "../MessageInput/MessageInput";
import style from "./Chat.module.css";

function Chat() {
  const { user, loading } = useAuth();
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [chat, setChat] = useState(null);
  const [chatError, setChatError] = useState(null);
  const { chatUuid } = useParams();
  const messageEndRef = useRef(null);
  const { updateChat, clearUnreadCount } = useOutletContext();
  const { content, clearContent, handleTyping } = useTyping(chat);
  const { sending, sendError, handleSendMessage } = useSendMessage(
    chatUuid,
    content,
    clearContent,
  );
  const { isTyping, recipientLastReadAt, markAsRead } = useChatSocket({
    chat,
    chatUuid,
    userId: user.id,
    setChat,
    updateChat,
    clearUnreadCount,
  });
  const { onlineUsers } = useSocket();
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

        markAsRead();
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
    messageEndRef.current?.scrollIntoView({ behavior: "instant" });
  }, [chat?.messages, isTyping]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style.chat}>
      <ChatHeader
        chat={chat}
        recipient={recipient}
        recipientIsOnline={recipientIsOnline}
      />
      <MessageList
        chat={chat}
        chatError={chatError}
        loadingMessages={loadingMessages}
        isTyping={isTyping}
        messageEndRef={messageEndRef}
        recipientLastReadAt={recipientLastReadAt}
        userId={user.id}
      />
      <MessageInput
        content={content}
        handleSendMessage={handleSendMessage}
        handleTyping={handleTyping}
        sendError={sendError}
        sending={sending}
      />
    </div>
  );
}

export default Chat;
