import { Link, Outlet } from "react-router";
import { getMyChats } from "../../services/ChatService";
import { useEffect, useState } from "react";
import ChatCard from "../ChatCard.jsx/ChatCard";
import style from "./ChatList.module.css";
import { useAuth } from "../../context/AuthContext";

function ChatList() {
  const [chats, setChats] = useState([]);
  const { user, loading } = useAuth();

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

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style["chat-list"]}>
      <div>
        <h2>Chats</h2>
        <div className="chat-list">
          {chats.map((chat) => {
            const recipient = chat.members.find(
              (member) => member.id !== user.id,
            );
            return (
              <Link to={`${chat.uuid}`}>
                <ChatCard
                  key={chat.id}
                  recipient={recipient.name}
                  avatarUrl={recipient.avatarUrl}
                />
              </Link>
            );
          })}
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default ChatList;
