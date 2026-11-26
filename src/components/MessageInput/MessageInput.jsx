import style from "./MessageInput.module.css";

function MessageInput({
  sendError,
  content,
  handleTyping,
  handleSendMessage,
  sending,
}) {
  return (
    <div className={style.messageInput}>
      {sendError && <p>{sendError}</p>}
      <input
        type="text"
        name="content"
        id="content"
        aria-label="Write a message"
        placeholder="Write a message"
        value={content}
        onChange={handleTyping}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSendMessage();
          }
        }}
      />
      <button onClick={handleSendMessage} disabled={sending || !content.trim()}>
        {sending ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

export default MessageInput;
