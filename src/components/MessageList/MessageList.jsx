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

  function belongsToSameGroup(previous, current) {
    if (!previous || !current || previous.senderId !== current.senderId) {
      return false;
    }

    const previousTime = new Date(previous.createdAt).getTime();
    const currentTime = new Date(current.createdAt).getTime();

    const difference = currentTime - previousTime;

    return difference >= 0 && difference <= 5 * 60 * 1000;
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
        {chat?.messages.map((message, index, messages) => {
          const previousMessage = messages[index - 1];
          const nextMessage = messages[index + 1];

          console.log(previousMessage);

          const isFirstInGroup = !belongsToSameGroup(previousMessage, message);

          const isLastInGroup = !belongsToSameGroup(message, nextMessage);

          return (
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
              isFirstInGroup={isFirstInGroup}
              isLastInGroup={isLastInGroup}
              onDelete={handleDeleteMessage}
            />
          );
        })}

        {isTyping && <div>...</div>}

        <div ref={messageEndRef} />
      </div>
    </div>
  );
}

export default MessageList;
