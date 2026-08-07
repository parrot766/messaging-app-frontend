import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUserProfile } from "../../services/userService";
import { useParams } from "react-router";
import { postSendFriendRequest } from "../../services/friendsService";

function UserProfile() {
  const { user, loading } = useAuth();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [sendingRequest, setSendingRequest] = useState(false);
  const [profileOwner, setProfileOwner] = useState({});
  const { username } = useParams();

  useEffect(() => {
    async function getUserData(username) {
      try {
        const data = await getUserProfile(username);
        setProfileOwner(data);
      } catch (error) {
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
    } catch (error) {
      console.error(error);
    } finally {
      setSendingRequest(false);
    }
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
        {profileOwner.friendshipStatus === "FRIENDS" && <div>Friends</div>}
        {profileOwner.friendshipStatus === "REQUEST_SENT" && (
          <div>Request sent</div>
        )}
        {profileOwner.friendshipStatus === "REQUEST_RECEIVED" && (
          <div>
            <button>Accept</button>
            <button>Reject</button>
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
