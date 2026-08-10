import style from "./FriendRequestCard.module.css";

function FriendRequestCard({
  name,
  avatarUrl,
  createdAt,
  processing,
  onAccept,
  onReject,
}) {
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
            <button disabled={processing} onClick={onAccept}>
              {processing ? "Processing..." : "Accept"}
            </button>
            <button disabled={processing} onClick={onReject}>
              {processing ? "Processing..." : "Reject"}
            </button>
          </div>
          <div>Sent {createdAt}</div>
        </div>
      </div>
    </div>
  );
}

export default FriendRequestCard;
