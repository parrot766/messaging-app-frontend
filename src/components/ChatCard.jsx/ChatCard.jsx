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
  const recipientAvatarUrl = avatarUrl ?? null;

  return (
    <div className={style.chatCard}>
      <img src={recipientAvatarUrl} className={style.avatar} />
      <div>
        <div>
          <div>
            {recipientName} {isOnline && " - online"}
          </div>
          {latestMessage && (
            <div> {formatMessageTimestamp(latestMessage.createdAt)}</div>
          )}
        </div>
        {latestMessage && (
          <div className={style.latestMessageWrapper}>
            <div className={style.latestMessage}>{latestMessage.content}</div>
            {unreadCount > 0 && <div>{unreadCount}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatCard;
