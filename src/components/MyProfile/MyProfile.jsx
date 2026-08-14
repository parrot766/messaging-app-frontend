import { useEffect, useState } from "react";
import {
  getMyProfile,
  updateMyBio,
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
  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState("");
  const [updatingBio, setUpdatingBio] = useState(false);
  const [friendRequests, setFriendRequests] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [processingRequestId, setProcessingRequestId] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  useEffect(() => {
    async function getUserData() {
      try {
        const data = await getMyProfile();
        setUser(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingProfile(false);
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
      } finally {
        setLoadingRequests(false);
      }
    }

    getFriendRequests();
  }, []);

  async function handleAcceptFriendRequest(requestId) {
    setProcessingRequestId(requestId);

    try {
      await postAcceptFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      console.error(error);
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleRejectFriendRequest(requestId) {
    setProcessingRequestId(requestId);

    try {
      await postRejectFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      console.error(error);
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleUpdateBio() {
    setUpdatingBio(true);

    try {
      const updatedUser = await updateMyBio(bio);
      setEditingBio(false);
      setUser(updatedUser);
      setBio("");
    } catch (error) {
      console.log(error);
    } finally {
      setUpdatingBio(false);
    }
  }

  async function handleAvatarChange(e) {
    setUploadingAvatar(true);

    try {
      const file = e.target.files[0];
      if (!file) return;

      const updatedUser = await updateMyAvatar(file);
      setUser(updatedUser);
    } catch (error) {
      console.error(error);
    } finally {
      setUploadingAvatar(false);
    }
  }

  if (loadingProfile) {
    return <div>Loading profile...</div>;
  }

  if (!user) {
    return <div>Unable to load profile</div>;
  }

  return (
    <div>
      <h2>My Profile</h2>
      <div>
        {uploadingAvatar ? (
          "Uploading avatar..."
        ) : (
          <div>
            Avatar: <img src={user.avatarUrl} />
            <input
              type="file"
              accept=".png, .jpg, .jpeg, image/png, image/jpeg"
              onChange={(e) => handleAvatarChange(e)}
            />
          </div>
        )}
        <div>Username: {user.username}</div>
        <div>
          {editingBio ? (
            <div>
              <label htmlFor="bio">Bio</label>
              <input
                type="text"
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
              <button disabled={updatingBio} onClick={handleUpdateBio}>
                Update bio
              </button>
            </div>
          ) : (
            <div>
              <div>Bio: {user.bio}</div>
              <button
                onClick={() => {
                  setBio(user.bio);
                  setEditingBio(true);
                }}
              >
                Edit bio
              </button>
            </div>
          )}
        </div>
        <div>
          <div>Friend requests:</div>
          {loadingRequests ? (
            <div>Loading requests...</div>
          ) : friendRequests.length === 0 ? (
            <div>No friend requests</div>
          ) : (
            <div>
              {friendRequests.map((request) => (
                <FriendRequestCard
                  key={request.id}
                  name={request.requester.profile.username}
                  avatarUrl={request.requester.profile.avatarUrl}
                  createdAt={request.createdAt}
                  processing={processingRequestId === request.id}
                  onAccept={() => handleAcceptFriendRequest(request.id)}
                  onReject={() => handleRejectFriendRequest(request.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
