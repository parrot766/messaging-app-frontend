import style from "./FriendRequestCard.module.css";

function FriendRequestCard({ name, avatarUrl, createdAt, onAccept, onReject }) {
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
            <button onClick={onAccept}>accept</button>
            <button onClick={onReject}>reject</button>
          </div>
          <div>Sent {createdAt}</div>
        </div>
      </div>
    </div>
  );
}

export default FriendRequestCard;
