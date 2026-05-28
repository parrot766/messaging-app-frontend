import { Link, Outlet } from "react-router";
import { getMyChats } from "../../services/ChatService";
import { useEffect, useState } from "react";
import ChatCard from "../ChatCard.jsx/ChatCard";
import style from "./ChatList.module.css";
import { useAuth } from "../../context/AuthContext";

function ChatList() {
  const [chats, setChats] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    async function getChats() {
      try {
        const chats = await getMyChats();
        console.log(chats);
        setChats(chats);
      } catch (error) {
        console.error(error);
      }
    }

    getChats();
  }, []);

  return (
    <div className={style["chat-list"]}>
      <div>
        <h2>Chats</h2>
        <div className="chat-list">
          {chats.map((chat) => {
            return (
              <Link to={`${chat.uuid}`}>
                <ChatCard
                  key={chat.id}
                  recipient={
                    chat.members[0].id !== user.id
                      ? chat.members[0].name
                      : chat.members[1].name
                  }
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
