import style from "./ChatCard.module.css";
import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";

function ChatCard({ recipient, avatarUrl, latestMessage }) {
  return (
    <div className={style.chatCard}>
      <img src={avatarUrl} className={style.avatar} />
      <div>
        <div>{recipient}</div>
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
