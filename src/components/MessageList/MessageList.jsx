import { getSocket } from "../../services/socketService";
import Message from "../Message/Message";
import style from "./MessageList.module.css";

function MessageList({
  loadingMessages,
  chatError,
  chat,
  userId,
  recipientLastReadAt,
  isTyping,
  messageEndRef,
}) {
  function handleDeleteMessage(messageId) {
    const socket = getSocket();

    socket.emit("delete-message", { messageId }, (response) => {
      if (!response.success) {
        console.error(response.error);
      }
    });
  }

  if (loadingMessages) {
    return <div className={style.chatMessages}>Loading messages...</div>;
  }

  if (chatError) {
    return <div className={style.chatMessages}>{chatError}</div>;
  }

  return (
    <div className={style.chatMessages}>
      <div className={style.messagesWrapper}>
        {chat?.messages.map((message) => (
          <Message
            key={message.id}
            messageId={message.id}
            content={message.content}
            createdAt={message.createdAt}
            isOwnMessage={message.senderId === userId}
            isRead={
              message.senderId === userId &&
              recipientLastReadAt &&
              new Date(message.createdAt) <= new Date(recipientLastReadAt)
            }
            onDelete={handleDeleteMessage}
          />
        ))}

        {isTyping && <div>...</div>}

        <div ref={messageEndRef} />
      </div>
    </div>
  );
}

export default MessageList;
