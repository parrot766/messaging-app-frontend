import { Link } from "react-router";
import style from "./FriendCard.module.css";

function FriendCard({ name, avatarUrl, unfriend, openChat }) {
  return (
    <div className={style["friend-card"]}>
      <img
        className={style.avatar}
        src={avatarUrl}
        alt={`${avatarUrl}'s avatar`}
      />
      <div>
        <Link to={`/users/${name}`}>{name}</Link>
        <div className={style.buttons}>
          <button onClick={openChat}>Open chat</button>
          <button onClick={unfriend}>Unfriend</button>
        </div>
      </div>
    </div>
  );
}

export default FriendCard;
