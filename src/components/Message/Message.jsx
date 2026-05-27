import style from "./Message.module.css";

function Message({ content, createdAt, isOwnMessage }) {
  return (
    <div className={isOwnMessage ? style.ownMessage : style.friendMessage}>
      <div>{content}</div>
      <div>{createdAt}</div>
    </div>
  );
}

export default Message;
