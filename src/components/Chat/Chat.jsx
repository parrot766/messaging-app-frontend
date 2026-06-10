import { useEffect, useState } from "react";
import { getCurrentChat, sendMessage } from "../../services/ChatService";
import { useParams } from "react-router";
import Message from "../Message/Message";
import { useAuth } from "../../context/AuthContext";
import style from "./Chat.module.css";

function Chat() {
  const { user, loading } = useAuth();
  const [chat, setChat] = useState(null);
  const [content, setContent] = useState("");
  const { chatUuid } = useParams();
  const recipient = chat?.members.find((member) => member.id !== user.id);

  useEffect(() => {
    async function getChat() {
      try {
        const chat = await getCurrentChat(chatUuid);

        setChat(chat);
      } catch (error) {
        console.log(error);
      }
    }

    getChat();
  }, [chatUuid]);

  async function handleSendMessage() {
    if (!content.trim()) return;

    try {
      const message = await sendMessage(chatUuid, content);
      setChat((prev) => ({ ...prev, messages: [...prev.messages, message] }));
      setContent("");
    } catch (error) {
      console.error(error);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style.chat}>
      <div className={style.topBar}>
        <div>{recipient ? recipient.name : "Loading..."}</div>
        <div>options</div>
      </div>
      <div className={style.chatMessages}>
        <div className={style.messagesWrapper}>
          {chat?.messages.map((message) => (
            <Message
              key={message.id}
              content={message.content}
              createdAt={message.createdAt}
              isOwnMessage={message.senderId === user.id}
            />
          ))}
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
        <button onClick={handleSendMessage} disabled={!content.trim()}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
