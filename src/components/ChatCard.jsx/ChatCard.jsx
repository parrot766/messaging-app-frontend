import style from "./ChatCard.module.css";

function ChatCard({ recipient, avatarUrl }) {
  return (
    <div>
      <div className={style.chatCard}>
        <img src={avatarUrl} className={style.avatar} />
        <div>{recipient}</div>
      </div>
    </div>
  );
}

export default ChatCard;
