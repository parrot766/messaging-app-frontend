import { Link } from "react-router";
import style from "./FriendCard.module.css";

function FriendCard({
  name,
  avatarUrl,
  unfriend,
  openChat,
  openingChat,
  unfriending,
}) {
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
          <button disabled={openingChat} onClick={openChat}>
            {openingChat ? "Opening Chat..." : "Open chat"}
          </button>
          <button disabled={unfriending} onClick={unfriend}>
            {unfriending ? "Unfriending..." : "Unfriend"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FriendCard;
