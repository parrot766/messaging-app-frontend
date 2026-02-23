import { useEffect, useState } from "react";
import { getMyFriends } from "../../services/friendsService";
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

  return (
    <div>
      {friends.map((friend) => (
        <FriendCard name={friend.name} avatarUrl={friend.avatarUrl} />
      ))}
    </div>
  );
}

export default FriendsList;
