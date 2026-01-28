function Message({ message }) {
  return (
    <div>
      <div>{message.content}</div>
      <div>{message.createdAt}</div>
    </div>
  );
}

export default Message;
