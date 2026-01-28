import { useEffect, useState } from "react";
import { getChatMessages } from "../../services/ChatService";
import { useParams } from "react-router";
import Message from "../Message/Message";

function Chat() {
  const [messages, setMessages] = useState([]);
  const { chatUuid } = useParams();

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

  return (
    <div>
      <div className="top-bar">
        <div>pfp + name</div>
        <div>options</div>
      </div>
      <div className="chat">
        <div>
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
        </div>
      </div>
      <div className="message-input">
        <input type="text" name="" id="" />
        <button>Send</button>
      </div>
    </div>
  );
}

export default Chat;
