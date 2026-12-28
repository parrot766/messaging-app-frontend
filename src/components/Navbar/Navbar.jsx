import { NavLink } from "react-router";
import style from "./Navbar.module.css";
import { useAuth } from "../../context/AuthContext";
import {
  MessagesSquare,
  MessageCircle,
  Users,
  UserRound,
  LogOut,
} from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();

  function getLinkClass({ isActive }) {
    return `${style.navLink} ${isActive ? style.active : ""}`;
  }

  return (
    <nav className={style.nav}>
      <div className={style.brand}>
        <MessagesSquare size={22} aria-hidden="true" />
        Messages
      </div>

      <div className={style.navLinks}>
        <NavLink to="/chats" className={getLinkClass}>
          <MessageCircle size={16} aria-hidden="true" />
          Chats
        </NavLink>

        <NavLink to="/friends" className={getLinkClass}>
          <Users size={16} aria-hidden="true" />
          Friends
        </NavLink>
      </div>

      <div className={style.accountActions}>
        <NavLink to="/profile" className={getLinkClass}>
          <UserRound size={16} aria-hidden="true" />
          Profile
        </NavLink>

        {user && (
          <button type="button" className={style.logoutButton} onClick={logout}>
            <LogOut size={16} aria-hidden="true" />
            Log out
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
