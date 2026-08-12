import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUserProfile } from "../../services/userService";
import { Link, useParams } from "react-router";
import { postSendFriendRequest } from "../../services/friendsService";

function UserProfile() {
  const { user, loading } = useAuth();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [sendingRequest, setSendingRequest] = useState(false);
  const [profileOwner, setProfileOwner] = useState({});
  const [profileNotFound, setProfileNotFound] = useState(false);
  const { username } = useParams();

  useEffect(() => {
    async function getUserData(username) {
      try {
        const data = await getUserProfile(username);
        setProfileOwner(data);
      } catch (error) {
        if (error.status === 404) {
          setProfileNotFound(true);
        }
        console.error(error);
      } finally {
        setLoadingProfile(false);
      }
    }

    getUserData(username);
  }, []);

  async function handleAddFriend() {
    try {
      setSendingRequest(true);
      await postSendFriendRequest(username);

      setProfileOwner((prev) => ({
        ...prev,
        friendshipStatus: "REQUEST_SENT",
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setSendingRequest(false);
    }
  }

  if (profileNotFound) {
    return <div>User not found</div>;
  }

  return loadingProfile ? (
    <div>Loading profile...</div>
  ) : (
    <div>
      <h2>{profileOwner.username}'s Profile</h2>
      <div>
        <img src={profileOwner.avatarUrl} />
        <div>{profileOwner.bio}</div>
      </div>
      <div>
        {profileOwner.friendshipStatus === "FRIENDS" && (
          <div>{`Friends since ${profileOwner.friendship.createdAt}`}</div>
        )}
        {profileOwner.friendshipStatus === "REQUEST_SENT" && (
          <div>Request sent</div>
        )}
        {profileOwner.friendshipStatus === "REQUEST_RECEIVED" && (
          <div>
            Friend request received. Manage your friend requests from{" "}
            <Link to="/profile">your rofile</Link>
          </div>
        )}

        {profileOwner.friendshipStatus === "NONE" && (
          <button disabled={sendingRequest} onClick={handleAddFriend}>
            {sendingRequest ? "Sending..." : "Add as friend"}
          </button>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
