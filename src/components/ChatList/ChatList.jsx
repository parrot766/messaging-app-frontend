import { Link, Outlet } from "react-router";
import { getMyChats } from "../../services/ChatService";
import { useEffect, useState } from "react";
import ChatCard from "../ChatCard.jsx/ChatCard";

function ChatList() {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    async function getChats() {
      try {
        const chats = await getMyChats();
        setChats(chats);
      } catch (error) {
        console.error(error);
      }
    }

    getChats();
  }, []);

  return (
    <div>
      <h2>Chats</h2>
      <div className="chat-list">
        {chats.map((chat) => {
          return (
            <Link to={`${chat.uuid}`}>
              <ChatCard key={chat.id} recipient={chat.members[1]} />
            </Link>
          );
        })}
      </div>
      <Outlet />
    </div>
  );
}

export default ChatList;
