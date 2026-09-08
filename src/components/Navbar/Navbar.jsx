import { Link } from "react-router";
import style from "./Navbar.module.css";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className={style.nav}>
      <Link to="/chats">Chats</Link>
      <Link to="/friends">Friends</Link>
      <div>
        <Link to="/profile">Profile</Link>
        {user && (
          <button type="button" onClick={logout}>
            logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
