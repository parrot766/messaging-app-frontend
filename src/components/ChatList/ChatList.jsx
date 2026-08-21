import { Link, Outlet } from "react-router";
import { getMyChats } from "../../services/ChatService";
import { useEffect, useState } from "react";
import ChatCard from "../ChatCard.jsx/ChatCard";
import style from "./ChatList.module.css";
import { useAuth } from "../../context/AuthContext";

function ChatList() {
  const [chats, setChats] = useState([]);
  const [loadingChats, setLoadingChats] = useState(true);
  const [chatError, setChatError] = useState(null);
  const { user, loading } = useAuth();

  useEffect(() => {
    async function getChats() {
      setChatError(null);

      try {
        const chats = await getMyChats();

        setChats(chats);
      } catch (error) {
        setChatError(error.message);
      } finally {
        setLoadingChats(false);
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
          {loadingChats ? (
            <div>Loading chats...</div>
          ) : chatError ? (
            <div>{chatError}</div>
          ) : (
            chats.map((chat) => {
              const recipient = chat.members.find(
                (member) => member.profile.userId !== user.id,
              );
              return (
                <Link to={`${chat.uuid}`} key={chat.id}>
                  <ChatCard
                    recipient={recipient.profile.username}
                    avatarUrl={recipient.profile.avatarUrl}
                  />
                </Link>
              );
            })
          )}
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default ChatList;
