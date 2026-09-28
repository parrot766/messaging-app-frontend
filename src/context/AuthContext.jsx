import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../services/authService";
import { setLogoutHandler } from "../services/api";
import { connectSocket, disconnectSocket } from "../services/socketService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const user = await getMe();
        setUser(user);
        connectSocket(token);
      } catch (error) {
        if (error.message === "UNAUTHORIZED") {
          logout();
        } else {
          console.error(error);
        }
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  useEffect(() => {
    setLogoutHandler(logout);
  }, [logout]);

  function login(user, token) {
    localStorage.setItem("token", token);
    setUser(user);
    connectSocket(token);
  }

  function logout() {
    disconnectSocket();
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext value={{ user, loading, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
