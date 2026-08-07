import { useEffect, useState } from "react";
import {
  getMyProfile,
  patchMyProfile,
  updateMyAvatar,
} from "../../services/userService";
import {
  getMyFriendRequests,
  postAcceptFriendRequest,
  postRejectFriendRequest,
} from "../../services/friendsService";
import FriendRequestCard from "../FriendRequestCard/FriendRequestCard";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [updates, setUpdates] = useState({});
  const [friendRequests, setFriendRequests] = useState([]);

  useEffect(() => {
    async function getUserData() {
      try {
        const data = await getMyProfile();
        setUser(data);
      } catch (error) {
        console.error(error);
      }
    }

    getUserData();
  }, []);

  useEffect(() => {
    async function getFriendRequests() {
      try {
        const requests = await getMyFriendRequests();
        setFriendRequests(requests);
      } catch (error) {
        console.error(error);
      }
    }

    getFriendRequests();
  }, []);

  async function handleAcceptFriendRequest(requestId) {
    try {
      await postAcceptFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function handleRejectFriendRequest(requestId) {
    try {
      await postRejectFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function handleSubmitClick() {
    try {
      const updatedUser = await patchMyProfile(updates);
      setEditing(false);
      setUser(updatedUser);
      setUpdates({});
    } catch (error) {
      console.log(error);
    }
  }

  async function handleAvatarChange(e) {
    try {
      const file = e.target.files[0];
      if (!file) return;

      const updatedUser = await updateMyAvatar(file);
      setUser(updatedUser);
    } catch (error) {
      console.error(error);
    }
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>My Profile</h2>
      <div>
        <div>
          Avatar: <img src={user.avatarUrl} />
          <input
            type="file"
            accept=".png, .jpg, .jpeg, image/png, image/jpeg"
            onChange={(e) => handleAvatarChange(e)}
          />
        </div>
        <div>Username: {user.username}</div>
        <div>
          {editing ? (
            <div>
              <label htmlFor="bio">Bio</label>
              <input
                type="text"
                id="bio"
                value={updates.bio}
                onChange={(e) => {
                  setUpdates((prev) => ({ ...prev, bio: e.target.value }));
                }}
              />
              <button onClick={handleSubmitClick}>Submit</button>
            </div>
          ) : (
            <div>
              <div>Bio: {user.bio}</div>
              <button
                onClick={() => {
                  setUpdates({ bio: user.bio });
                  setEditing(!editing);
                }}
              >
                Edit
              </button>
            </div>
          )}
        </div>
        <div>
          <div>Friend requests:</div>
          <div>
            {friendRequests.map((request) => (
              <FriendRequestCard
                key={request.id}
                name={request.requester.profile.username}
                avatarUrl={request.requester.profile.avatarUrl}
                createdAt={request.createdAt}
                onAccept={() => handleAcceptFriendRequest(request.id)}
                onReject={() => handleRejectFriendRequest(request.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
