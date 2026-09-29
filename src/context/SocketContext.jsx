import { createContext, useContext, useEffect, useState } from "react";
import { getSocket } from "../services/socketService";
import { useAuth } from "./AuthContext";

const SocketContext = createContext();

export function SocketProvider({ children }) {
  const { user, loading } = useAuth();
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (loading || !user) return;

    const socket = getSocket();

    if (!socket) return;

    function handleOnlineUsers(userIds) {
      setOnlineUsers(userIds);
    }

    function handleUserOnline({ userId }) {
      setOnlineUsers((prev) => {
        if (prev.includes(userId)) return prev;

        return [...prev, userId];
      });
    }

    function handleUserOffline({ userId }) {
      setOnlineUsers((prev) => prev.filter((id) => id !== userId));
    }

    function handleConnect() {
      socket.emit("get-online-users");
    }

    socket.on("online-users", handleOnlineUsers);
    socket.on("user-online", handleUserOnline);
    socket.on("user-offline", handleUserOffline);
    socket.on("connect", handleConnect);

    function handleConnect() {
      socket.emit("get-online-users");
    }

    return () => {
      socket.off("online-users", handleOnlineUsers);
      socket.off("user-online", handleUserOnline);
      socket.off("user-offline", handleUserOffline);
      socket.off("connect", handleConnect);
    };
  }, [user, loading]);

  return <SocketContext value={{ onlineUsers }}>{children}</SocketContext>;
}

export function useSocket() {
  return useContext(SocketContext);
}
