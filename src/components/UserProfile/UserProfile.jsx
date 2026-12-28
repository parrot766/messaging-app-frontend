import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, UserPlus } from "lucide-react";
import { getUserProfile } from "../../services/userService";
import { postSendFriendRequest } from "../../services/friendsService";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import PageContainer from "../PageContainer/PageContainer";
import LoadingState from "../LoadingState/LoadingState";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import FriendshipStatus from "../FriendshipStatus/FriendshipStatus";
import style from "./UserProfile.module.css";

function UserProfile() {
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [sendingRequest, setSendingRequest] = useState(false);
  const [profileOwner, setProfileOwner] = useState(null);
  const [profileError, setProfileError] = useState(null);
  const [requestError, setRequestError] = useState(null);
  const { username } = useParams();

  useEffect(() => {
    async function getUserData() {
      setLoadingProfile(true);
      setProfileError(null);

      try {
        const data = await getUserProfile(username);
        setProfileOwner(data);
      } catch (error) {
        setProfileError(error.message);
      } finally {
        setLoadingProfile(false);
      }
    }

    getUserData();
  }, [username]);

  async function handleAddFriend() {
    if (sendingRequest || profileOwner?.friendshipStatus !== "NONE") return;

    setSendingRequest(true);
    setRequestError(null);

    try {
      await postSendFriendRequest(username);

      setProfileOwner((prev) => ({
        ...prev,
        friendshipStatus: "REQUEST_SENT",
      }));
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setSendingRequest(false);
    }
  }

  return (
    <PageContainer title="User profile">
      <Link to="/friends" className={style.backLink}>
        <ArrowLeft size={16} aria-hidden="true" />
        Back to friends
      </Link>

      {loadingProfile ? (
        <LoadingState message="Loading profile..." />
      ) : profileError || !profileOwner ? (
        <ErrorMessage message={profileError || "Unable to load profile."} />
      ) : (
        <section
          className={style.profileCard}
          aria-label={`${profileOwner.username}'s profile`}
        >
          <div className={style.identity}>
            <Avatar
              src={profileOwner.avatarUrl}
              name={profileOwner.username}
              size={88}
            />

            <div className={style.identityInfo}>
              <h2 className={style.username}>{profileOwner.username}</h2>

              <FriendshipStatus
                status={profileOwner.friendshipStatus}
                friendsSince={profileOwner.friendship?.createdAt}
              />
            </div>
          </div>

          <div className={style.bioSection}>
            <h3>About me</h3>

            <p className={profileOwner.bio ? style.bio : style.emptyBio}>
              {profileOwner.bio || "No bio provided."}
            </p>
          </div>

          {profileOwner.friendshipStatus === "NONE" && (
            <div className={style.actionSection}>
              <ErrorMessage message={requestError} />

              <div className={style.actions}>
                <Button
                  variant="primary"
                  loading={sendingRequest}
                  disabled={sendingRequest}
                  onClick={handleAddFriend}
                >
                  {!sendingRequest && <UserPlus size={16} aria-hidden="true" />}

                  {sendingRequest ? "Sending request..." : "Add friend"}
                </Button>
              </div>
            </div>
          )}

          {profileOwner.friendshipStatus === "REQUEST_RECEIVED" && (
            <div className={style.actionSection}>
              <div className={style.requestNotice}>
                <UserPlus size={20} aria-hidden="true" />

                <div className={style.noticeContent}>
                  <p>{profileOwner.username} wants to be your friend.</p>

                  <span>
                    You can respond to this request from your profile.
                  </span>

                  <Link to="/profile">Manage friend requests</Link>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </PageContainer>
  );
}

export default UserProfile;
