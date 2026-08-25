import style from "./ChatCard.module.css";
import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";

function ChatCard({ recipient, avatarUrl, latestMessage }) {
  const recipientName = recipient ?? "Deleted user";
  const recipientAvatarUrl = avatarUrl ?? null;

  return (
    <div className={style.chatCard}>
      <img src={recipientAvatarUrl} className={style.avatar} />
      <div>
        <div>{recipientName}</div>
        {latestMessage && (
          <div className={style.latestMessage}>
            <div>{latestMessage.content}</div>
            <div>{formatMessageTimestamp(latestMessage.createdAt)}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatCard;
