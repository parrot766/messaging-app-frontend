import style from "./ChatHeader.module.css";

function ChatHeader({ chat, recipient, recipientIsOnline }) {
  return (
    <div className={style.topBar}>
      {!chat ? (
        "Loading"
      ) : recipient ? (
        <div className={style.chatRecipient}>
          <img src={recipient.profile.avatarUrl} />
          <div>{recipient.profile.username}</div>
          <div>{recipientIsOnline ? "Online" : "Offline"}</div>
        </div>
      ) : (
        <div className={style.chatRecipient}>
          <div>Deleted user</div>
        </div>
      )}

      <div>options</div>
    </div>
  );
}

export default ChatHeader;
