import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";
import style from "./Message.module.css";

function Message({
  messageId,
  content,
  createdAt,
  isOwnMessage,
  isRead,
  isFirstInGroup,
  isLastInGroup,
  onDelete,
}) {
  return (
    <div
      className={[
        style.message,
        isOwnMessage ? style.ownMessage : style.friendMessage,
        isFirstInGroup ? style.firstInGroup : "",
        isLastInGroup ? style.lastInGroup : "",
      ].join(" ")}
    >
      <div className={style.bubbleWrapper}>
        <div className={style.bubble}>{content}</div>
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

      {isLastInGroup && (
        <div className={style.metadata}>
          <time dateTime={new Date(createdAt).toISOString()}>
            {formatMessageTimestamp(createdAt)}
          </time>
          {isOwnMessage && (
            <span className={style.messageStatus}>
              {isRead ? "Read" : "Sent"}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Message;
