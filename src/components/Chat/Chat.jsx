import { useEffect, useState } from "react";
import { getChatMessages, sendMessage } from "../../services/ChatService";
import { useLocation, useParams } from "react-router";
import Message from "../Message/Message";
import { useAuth } from "../../context/AuthContext";
import style from "./Chat.module.css";

function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const { chatUuid } = useParams();
  const location = useLocation();
  const recipient = location.state?.recipient;

  useEffect(() => {
    async function getMessages() {
      try {
        const messages = await getChatMessages(chatUuid);
        setMessages(messages);
      } catch (error) {
        console.log(error);
      }
    }

    getMessages();
  }, [chatUuid]);

  async function handleSendMessage() {
    if (!content.trim()) return;

    try {
      const message = await sendMessage(chatUuid, content);
      setMessages((prevMsgs) => [...prevMsgs, message]);
      setContent("");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div className="top-bar">
        <div>{recipient ? recipient.name : "Loading..."}</div>
        <div>options</div>
      </div>
      <div className="chat">
        <div className={style.chatMessages}>
          {messages.map((message) => (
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
