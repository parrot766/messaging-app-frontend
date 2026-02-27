import { useEffect, useState } from "react";
import { deleteFriend, getMyFriends } from "../../services/friendsService";
import FriendCard from "../FriendCard/FriendCard";

function FriendsList() {
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    async function getFriends() {
      try {
        setFriends(await getMyFriends());
      } catch (error) {
        console.log(error);
      }
    }

    getFriends();
  }, []);

  async function handleUnfriend(username) {
    try {
      await deleteFriend(username);

      setFriends((prev) => prev.filter((friend) => friend.name !== username));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      {friends.map((friend) => (
        <FriendCard
          name={friend.name}
          avatarUrl={friend.avatarUrl}
          unfriend={() => handleUnfriend(friend.name)}
        />
      ))}
    </div>
  );
}

export default FriendsList;
