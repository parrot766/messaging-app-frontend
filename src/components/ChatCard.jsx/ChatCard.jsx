import style from "./ChatCard.module.css";
import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";
import Avatar from "../Avatar/Avatar";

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
      <Avatar src={avatarUrl} name={recipientName} size={44} />

      <div className={style.content}>
        <div className={style.topRow}>
          <span className={style.recipient}>{recipientName}</span>

          {isOnline && (
            <span className={style.onlineDot} role="img" aria-label="Online" />
          )}

          {latestMessage && (
            <time className={style.timestamp}>
              {formatMessageTimestamp(latestMessage.createdAt)}
            </time>
          )}
        </div>

        <div
          className={`${style.bottomRow} ${unreadCount > 0 ? style.unreadMessage : ""}`}
        >
          <span className={style.latestMessage}>
            {latestMessage?.content ?? "No messages yet"}
          </span>

          {unreadCount > 0 && (
            <span className={style.unreadBadge}>
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatCard;
