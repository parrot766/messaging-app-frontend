import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";
import style from "./Message.module.css";

function Message({
  messageId,
  content,
  createdAt,
  isOwnMessage,
  isRead,
  onDelete,
}) {
  return (
    <div
      className={`${style.message} ${isOwnMessage ? style.ownMessage : style.friendMessage}`}
    >
      <div className={style.bubble}>{content}</div>

      <div className={style.metadata}>
        <time dateTime={new Date(createdAt).toISOString()}>
          {formatMessageTimestamp(createdAt)}
        </time>
        {isOwnMessage && (
          <span className={style.messageStatus}>
            {isRead ? "Read" : "Sent"}
          </span>
        )}
        {isOwnMessage && (
          <button
            type="button"
            className={style.deleteButton}
            onClick={() => onDelete(messageId)}
            aria-label="Delete message"
            title="Delete message"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default Message;
