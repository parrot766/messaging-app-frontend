import style from "./ChatCard.module.css";
import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";

function ChatCard({
  recipient,
  avatarUrl,
  latestMessage,
  unreadCount,
  isOnline,
}) {
  const recipientName = recipient ?? "Deleted user";

  return (
    <div className={style.chatCard}>
      {avatarUrl ? (
        <img src={avatarUrl} className={style.avatar} />
      ) : (
        <div className={style.avatarFallback}>
          {recipientName.charAt(0).toUpperCase()}
        </div>
      )}

      <div className={style.content}>
        <div className={style.topRow}>
          <span className={style.recipient}>{recipientName}</span>

          <span className={`${style.status} ${isOnline ? style.online : ""}`}>
            {isOnline ? "Online" : "Offline"}
          </span>

          {latestMessage && (
            <time className={style.timestamp}>
              {formatMessageTimestamp(latestMessage.createdAt)}
            </time>
          )}
        </div>

        <div className={style.bottomRow}>
          <span className={style.latestMessage}>
            {latestMessage?.content ?? "No messages yet"}
          </span>

          {unreadCount > 0 && (
            <span className={style.unreadBadge}>{unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatCard;
