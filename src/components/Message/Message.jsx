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
    <div className={isOwnMessage ? style.ownMessage : style.friendMessage}>
      <div>{content}</div>
      <div>{formatMessageTimestamp(createdAt)}</div>

      {isOwnMessage && <div>{isRead ? "Read" : "Sent"}</div>}
      {isOwnMessage && (
        <button onClick={() => onDelete(messageId)}>delete</button>
      )}
    </div>
  );
}

export default Message;
