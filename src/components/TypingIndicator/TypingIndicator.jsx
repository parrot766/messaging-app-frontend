import style from "./TypingIndicator.module.css";

function TypingIndicator() {
  return (
    <div
      className={style.typingIndicator}
      role="status"
      aria-label="Recipient is typing"
    >
      <span />
      <span />
      <span />
    </div>
  );
}

export default TypingIndicator;
