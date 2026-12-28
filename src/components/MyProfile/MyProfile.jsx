import { useEffect, useState, useRef } from "react";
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
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import PageContainer from "../PageContainer/PageContainer";
import EmptyState from "../EmptyState/EmptyState";
import LoadingState from "../LoadingState/LoadingState";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import { Camera, Pencil, UserPlus } from "lucide-react";
import style from "./MyProfile.module.css";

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
  const [profileError, setProfileError] = useState(null);
  const [requestsError, setRequestsError] = useState(null);
  const [requestActionError, setRequestActionError] = useState(null);
  const [bioError, setBioError] = useState(null);
  const [avatarError, setAvatarError] = useState(null);

  const avatarInputRef = useRef(null);

  useEffect(() => {
    async function getUserData() {
      setProfileError(null);

      try {
        const data = await getMyProfile();
        setUser(data);
      } catch (error) {
        setProfileError(error.message);
      } finally {
        setLoadingProfile(false);
      }
    }

    getUserData();
  }, []);

  useEffect(() => {
    async function getFriendRequests() {
      setRequestsError(null);

      try {
        const requests = await getMyFriendRequests();
        setFriendRequests(requests);
      } catch (error) {
        setRequestsError(error.message);
      } finally {
        setLoadingRequests(false);
      }
    }

    getFriendRequests();
  }, []);

  async function handleAcceptFriendRequest(requestId) {
    setProcessingRequestId(requestId);
    setRequestActionError(null);

    try {
      await postAcceptFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      setRequestActionError(error.message);
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleRejectFriendRequest(requestId) {
    setProcessingRequestId(requestId);
    setRequestActionError(null);

    try {
      await postRejectFriendRequest(requestId);
      setFriendRequests((prev) =>
        prev.filter((request) => request.id !== requestId),
      );
    } catch (error) {
      setRequestActionError(error.message);
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleUpdateBio() {
    setUpdatingBio(true);
    setBioError(null);

    try {
      const updatedUser = await updateMyBio(bio);
      setEditingBio(false);
      setUser(updatedUser);
      setBio("");
    } catch (error) {
      setBioError(error.message);
    } finally {
      setUpdatingBio(false);
    }
  }

  async function handleAvatarChange(e) {
    const file = e.target.files[0];

    e.target.value = "";

    if (!file || uploadingAvatar) return;

    setUploadingAvatar(true);
    setAvatarError(null);

    try {
      const updatedUser = await updateMyAvatar(file);
      setUser(updatedUser);
    } catch (error) {
      setAvatarError(error.message);
    } finally {
      setUploadingAvatar(false);
    }
  }

  function handleEditBio() {
    setBio(user.bio ?? "");
    setBioError(null);
    setEditingBio(true);
  }

  function handleCancelBio() {
    setBio("");
    setBioError(null);
    setEditingBio(false);
  }

  return (
    <PageContainer
      title="My profile"
      description="Manage your personal information and friend requests."
    >
      {loadingProfile ? (
        <LoadingState message="Loading profile..." />
      ) : profileError || !user ? (
        <ErrorMessage message={profileError || "Unable to load profile."} />
      ) : (
        <section
          className={style.profileCard}
          aria-label="Personal information"
        >
          <div className={style.identity}>
            <Avatar src={user.avatarUrl} name={user.username} size={88} />

            <div className={style.identityInfo}>
              <h2 className={style.username}>{user.username}</h2>

              <input
                ref={avatarInputRef}
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleAvatarChange}
                hidden
              />

              <div className={style.avatarActions}>
                <Button
                  variant="secondary"
                  loading={uploadingAvatar}
                  disabled={uploadingAvatar}
                  onClick={() => avatarInputRef.current?.click()}
                >
                  {!uploadingAvatar && <Camera size={16} aria-hidden="true" />}

                  {uploadingAvatar ? "Uploading..." : "Change avatar"}
                </Button>

                <span className={style.hint}>JPG or PNG</span>
              </div>
            </div>
          </div>

          <ErrorMessage message={avatarError} />

          <div className={style.bioSection}>
            <div className={style.sectionHeader}>
              <h3>About me</h3>

              {!editingBio && (
                <Button variant="ghost" onClick={handleEditBio}>
                  <Pencil size={14} aria-hidden="true" />
                  Edit
                </Button>
              )}
            </div>

            {editingBio ? (
              <form
                className={style.bioEditor}
                onSubmit={(e) => {
                  e.preventDefault();

                  if (updatingBio || bio === (user.bio ?? "")) return;

                  handleUpdateBio();
                }}
              >
                <label htmlFor="bio" className={style.hint}>
                  Your bio
                </label>

                <textarea
                  id="bio"
                  value={bio}
                  rows={4}
                  placeholder="Tell us a little about yourself..."
                  disabled={updatingBio}
                  onChange={(e) => setBio(e.target.value)}
                />

                <ErrorMessage message={bioError} />

                <div className={style.editorActions}>
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={updatingBio}
                    onClick={handleCancelBio}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    variant="primary"
                    loading={updatingBio}
                    disabled={updatingBio || bio === (user.bio ?? "")}
                  >
                    {updatingBio ? "Saving..." : "Save changes"}
                  </Button>
                </div>
              </form>
            ) : (
              <p className={user.bio ? style.bio : style.emptyBio}>
                {user.bio || "You haven't added a bio yet."}
              </p>
            )}
          </div>
        </section>
      )}

      <section className={style.requestsSection}>
        <div className={style.sectionHeader}>
          <h2>Friend requests</h2>

          {!loadingRequests && !requestsError && (
            <span className={style.count}>{friendRequests.length}</span>
          )}
        </div>

        <ErrorMessage message={requestActionError} />

        <div className={style.requestsList}>
          {loadingRequests ? (
            <LoadingState message="Loading requests..." />
          ) : requestsError ? (
            <div className={style.requestFeedback}>
              <ErrorMessage message={requestsError} />
            </div>
          ) : friendRequests.length === 0 ? (
            <EmptyState
              icon={UserPlus}
              title="No pending requests"
              description="New friend requests will appear here."
            />
          ) : (
            friendRequests.map((request) => (
              <FriendRequestCard
                key={request.id}
                name={request.requester.profile.username}
                avatarUrl={request.requester.profile.avatarUrl}
                createdAt={request.createdAt}
                processing={processingRequestId === request.id}
                disabled={processingRequestId !== null}
                onAccept={() => handleAcceptFriendRequest(request.id)}
                onReject={() => handleRejectFriendRequest(request.id)}
              />
            ))
          )}
        </div>
      </section>
    </PageContainer>
  );
}

export default MyProfile;
