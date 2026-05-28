function ChatCard({ recipient, avatarUrl }) {
  return (
    <div>
      <div>
        <img src={avatarUrl} />
        <div>{recipient}</div>
      </div>
    </div>
  );
}

export default ChatCard;
