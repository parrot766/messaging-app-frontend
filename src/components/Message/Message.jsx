import { formatMessageTimestamp } from "../../utils/formatMessageTimestamp";
import style from "./Message.module.css";

function Message({ content, createdAt, isOwnMessage, isRead }) {
  return (
    <div className={isOwnMessage ? style.ownMessage : style.friendMessage}>
      <div>{content}</div>
      <div>{formatMessageTimestamp(createdAt)}</div>

      {isOwnMessage && <div>{isRead ? "Read" : "Sent"}</div>}
    </div>
  );
}

export default Message;
