import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUserProfile } from "../../services/userService";
import { useParams } from "react-router";

function UserProfile() {
  const { user, loading } = useAuth();
  const [loadingProfile, setLoadingProfile] = useState(true);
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

  return loadingProfile ? (
    <div>Loading profile...</div>
  ) : (
    <div>
      <h2>{profileOwner.name}'s Profile</h2>
      <div>
        <img src={profileOwner.avatarUrl} />
        <div>{profileOwner.bio}</div>
      </div>
    </div>
  );
}

export default UserProfile;
