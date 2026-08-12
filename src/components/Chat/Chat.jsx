import { useEffect, useState } from "react";
import { getCurrentChat, sendMessage } from "../../services/ChatService";
import { useParams } from "react-router";
import Message from "../Message/Message";
import { useAuth } from "../../context/AuthContext";
import style from "./Chat.module.css";

function Chat() {
  const { user, loading } = useAuth();
  const [sending, setSending] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [chat, setChat] = useState(null);
  const [content, setContent] = useState("");
  const { chatUuid } = useParams();
  const recipient = chat?.members.find(
    (member) => member.profile.userId !== user.id,
  );

  useEffect(() => {
    async function getChat() {
      try {
        const chat = await getCurrentChat(chatUuid);

        setChat(chat);
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingMessages(false);
      }
    }

    getChat();
  }, [chatUuid]);

  async function handleSendMessage() {
    if (!content.trim()) return;

    setSending(true);

    try {
      const message = await sendMessage(chatUuid, content);
      setChat((prev) => ({ ...prev, messages: [...prev.messages, message] }));
      setContent("");
    } catch (error) {
      console.error(error);
    } finally {
      setSending(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style.chat}>
      <div className={style.topBar}>
        <div>{recipient ? recipient.profile.username : "Loading..."}</div>
        <div>options</div>
      </div>
      <div className={style.chatMessages}>
        <div className={style.messagesWrapper}>
          {loadingMessages ? (
            <div>Loading messages...</div>
          ) : (
            chat?.messages.map((message) => (
              <Message
                key={message.id}
                content={message.content}
                createdAt={message.createdAt}
                isOwnMessage={message.senderId === user.id}
              />
            ))
          )}
        </div>
      </div>
      <div className="message-input">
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
