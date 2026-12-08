import { NavLink, Outlet } from "react-router";
import { getMyChats } from "../../services/ChatService";
import { useEffect, useState } from "react";
import ChatCard from "../ChatCard.jsx/ChatCard";
import style from "./ChatList.module.css";
import { useAuth } from "../../context/AuthContext";
import { useSocket } from "../../context/SocketContext";
import { getSocket } from "../../services/socketService";

function ChatList() {
  const [chats, setChats] = useState([]);
  const [loadingChats, setLoadingChats] = useState(true);
  const [chatError, setChatError] = useState(null);
  const { user, loading } = useAuth();
  const { onlineUsers } = useSocket();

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

  function updateChat(newMessage) {
    setChats((currentChats) => {
      const updatedChats = currentChats.map((chat) =>
        chat.id === newMessage.chatId
          ? {
              ...chat,
              latestMessage: newMessage,
            }
          : chat,
      );

      const updatedChat = updatedChats.find(
        (chat) => chat.id === newMessage.chatId,
      );

      return [
        updatedChat,
        ...updatedChats.filter((chat) => chat.id !== newMessage.chatId),
      ];
    });
  }

  function clearUnreadCount(chatUuid) {
    setChats((currentChats) =>
      currentChats.map((chat) =>
        chat.uuid === chatUuid ? { ...chat, unreadCount: 0 } : chat,
      ),
    );
  }

  function incrementUnreadCount(chatId) {
    setChats((currentChats) =>
      currentChats.map((chat) =>
        chat.id === chatId
          ? { ...chat, unreadCount: chat.unreadCount + 1 }
          : chat,
      ),
    );
  }

  useEffect(() => {
    const socket = getSocket();

    if (!socket) return;

    function handleNewMessage(message) {
      updateChat(message);

      if (message.senderId === user.id) return;

      incrementUnreadCount(message.chatId);
    }

    socket.on("new-message", handleNewMessage);

    return () => {
      socket.off("new-message", handleNewMessage);
    };
  }, [user]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className={style.chatWrapper}>
      <aside className={style.sidebar}>
        <div className={style.sidebarHeader}>
          <h2>Messages</h2>
        </div>

        <div className={style.chatList}>
          {loadingChats ? (
            <div>Loading chats...</div>
          ) : chatError ? (
            <div>{chatError}</div>
          ) : (
            chats.map((chat) => {
              const recipient = chat.members.find(
                (member) => member.profile?.userId !== user.id,
              );
              return (
                <NavLink
                  to={`${chat.uuid}`}
                  key={chat.id}
                  className={({ isActive }) =>
                    `${style.chatLink} ${isActive ? style.active : ""}`
                  }
                >
                  <ChatCard
                    recipient={recipient?.profile.username}
                    avatarUrl={recipient?.profile.avatarUrl}
                    latestMessage={chat.latestMessage}
                    unreadCount={chat.unreadCount}
                    isOnline={onlineUsers.includes(recipient?.profile.userId)}
                  />
                </NavLink>
              );
            })
          )}
        </div>
      </aside>
      <Outlet context={{ updateChat, clearUnreadCount }} />
    </div>
  );
}

export default ChatList;
