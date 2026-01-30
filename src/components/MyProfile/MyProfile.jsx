import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/userService";

function MyProfile() {
  const [user, setUser] = useState([]);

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

  return (
    <div>
      <h2>My Profile</h2>
      <div>
        <div>
          Avatar: <img src={user.avatarUrl} />
        </div>
        <div>Username: {user.name}</div>
        <div>Bio: {user.bio}</div>
      </div>
    </div>
  );
}

export default MyProfile;
