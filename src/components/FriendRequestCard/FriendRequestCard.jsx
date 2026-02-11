import style from "./FriendRequestCard.module.css";

function FriendRequestCard({ name, avatarUrl, createdAt }) {
  return (
    <div className={style.request}>
      <div className={style.requester}>
        <img
          className={style.avatar}
          src={avatarUrl}
          alt={`${name}'s avatar`}
        />
        <div>
          <div>{name}</div>
          <div className={style.buttons}>
            <button>accept</button>
            <button>reject</button>
          </div>
          <div>Sent {createdAt}</div>
        </div>
      </div>
    </div>
  );
}

export default FriendRequestCard;
