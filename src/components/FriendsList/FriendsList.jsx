import { useEffect, useState } from "react";
import { deleteFriend, getMyFriends } from "../../services/friendsService";
import FriendCard from "../FriendCard/FriendCard";
import { openChat } from "../../services/ChatService";
import { useNavigate } from "react-router";
import { Users } from "lucide-react";
import LoadingState from "../LoadingState/LoadingState";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import PageContainer from "../PageContainer/PageContainer";
import EmptyState from "../EmptyState/EmptyState";
import style from "./FriendsList.module.css";

function FriendsList() {
  const [loadingFriends, setLoadingFriends] = useState(true);
  const [unfriending, setUnfriending] = useState(null);
  const [openingChat, setOpeningChat] = useState(null);
  const [friendsError, setFriendsError] = useState(null);
  const [unfriendError, setUnfriendError] = useState(null);
  const [openChatError, setOpenChatError] = useState(null);
  const [friends, setFriends] = useState([]);
  const navigate = useNavigate();

  const isBusy = openingChat !== null || unfriending !== null;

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
    if (openingChat !== null || unfriending !== null) return;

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
    if (openingChat !== null || unfriending !== null) return;

    setOpeningChat(memberName);
    setOpenChatError(null);

    try {
      const chat = await openChat(memberName);

      navigate(`/chats/${chat.uuid}`);
    } catch (error) {
      setOpenChatError(error.message);
    } finally {
      setOpeningChat(null);
    }
  }

  return (
    <PageContainer
      title="Friends"
      description="Manage your friends and start conversations."
    >
      {loadingFriends ? (
        <LoadingState message="Loading friends..." />
      ) : friendsError ? (
        <ErrorMessage message={friendsError} />
      ) : (
        <section className={style.section}>
          <div className={style.sectionHeader}>
            <h2>All friends</h2>

            <span className={style.count}>{friends.length}</span>
          </div>

          <ErrorMessage message={unfriendError} />
          <ErrorMessage message={openChatError} />

          <div className={style.friendsList}>
            {friends.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No friends yet"
                description="Your friends will appear here once you connect with them."
              />
            ) : (
              friends.map((friend) => {
                const { username, avatarUrl, userId } = friend.profile;

                return (
                  <FriendCard
                    key={userId}
                    name={username}
                    avatarUrl={avatarUrl}
                    unfriend={() => handleUnfriend(username)}
                    openChat={() => handleOpenChat(username)}
                    openingChat={openingChat === username}
                    unfriending={unfriending === username}
                    disabled={isBusy}
                  />
                );
              })
            )}
          </div>
        </section>
      )}
    </PageContainer>
  );
}

export default FriendsList;
