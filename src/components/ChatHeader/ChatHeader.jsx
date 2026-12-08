import Avatar from "../Avatar/Avatar";
import style from "./ChatHeader.module.css";

function ChatHeader({ chat, recipient, recipientIsOnline }) {
  const recipientName = recipient?.profile?.username ?? "Deleted user";

  const avatarUrl = recipient?.profile?.avatarUrl;

  return (
    <header className={style.topBar}>
      {!chat ? (
        <span className={style.loading}>Loading...</span>
      ) : (
        <div className={style.chatRecipient}>
          <Avatar src={avatarUrl} name={recipientName} size={44} />

          <div className={style.recipientInfo}>
            <span className={style.recipientName}>{recipientName}</span>

            {recipient?.profile && (
              <div className={style.presence}>
                <span
                  className={`${style.statusDot} ${
                    recipientIsOnline ? style.online : ""
                  }`}
                />

                <span>{recipientIsOnline ? "Online" : "Offline"}</span>
              </div>
            )}
          </div>
        </div>
      )}
      <div>options</div>
    </header>
  );
}

export default ChatHeader;
