import { useEffect, useState } from "react";
import { deleteFriend, getMyFriends } from "../../services/friendsService";
import FriendCard from "../FriendCard/FriendCard";
import { openChat } from "../../services/ChatService";
import { useNavigate } from "react-router";

function FriendsList() {
  const [loadingFriends, setLoadingFriends] = useState(true);
  const [unfriending, setUnfriending] = useState(null);
  const [openingChat, setOpeningChat] = useState(false);
  const [friendsError, setFriendsError] = useState(null);
  const [unfriendError, setUnfriendError] = useState(null);
  const [openChatError, setOpenChatError] = useState(null);
  const [friends, setFriends] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getFriends() {
      setFriendsError(null);

      try {
        setFriends(await getMyFriends());
      } catch (error) {
        setFriendsError(error.message);
      } finally {
        setLoadingFriends(false);
      }
    }

    getFriends();
  }, []);

  async function handleUnfriend(username) {
    setUnfriending(username);
    setUnfriendError(null);

    try {
      await deleteFriend(username);

      setFriends((prev) =>
        prev.filter((friend) => friend.profile.username !== username),
      );
    } catch (error) {
      setUnfriendError(error.message);
    } finally {
      setUnfriending(null);
    }
  }

  async function handleOpenChat(memberName) {
    setOpeningChat(true);
    setOpenChatError(null);

    try {
      const chat = await openChat(memberName);
      navigate(`/chats/${chat.uuid}`);
    } catch (error) {
      setOpenChatError(error.message);
    } finally {
      setOpeningChat(false);
    }
  }

  return loadingFriends ? (
    <div>Loading friends...</div>
  ) : friendsError ? (
    <div>{friendsError}</div>
  ) : friends.length === 0 ? (
    <div>You have no friends yet :(</div>
  ) : (
    <div>
      {unfriendError && <p>{unfriendError}</p>}
      {openChatError && <p>{openChatError}</p>}
      {friends.map((friend) => (
        <FriendCard
          key={friend.profile.userId}
          name={friend.profile.username}
          avatarUrl={friend.profile.avatarUrl}
          unfriend={() => handleUnfriend(friend.profile.username)}
          openChat={() => handleOpenChat(friend.profile.username)}
          openingChat={openingChat}
          unfriending={unfriending}
        />
      ))}
    </div>
  );
}

export default FriendsList;
