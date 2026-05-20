import { Link } from "react-router";
import style from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={style.nav}>
      <Link to="/chats">Chats</Link>
      <Link to="/friends">Friends</Link>
      <Link to="/profile">Profile</Link>
    </nav>
  );
}

export default Navbar;
