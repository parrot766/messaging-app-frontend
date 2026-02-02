import { useEffect, useState } from "react";
import { getMyProfile, patchMyProfile } from "../../services/userService";

function MyProfile() {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const [updates, setUpdates] = useState({});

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

  if (!user) {
    <div>Loading...</div>;
  }

  return (
    <div>
      <h2>My Profile</h2>
      <div>
        <div>
          Avatar: <img src={user.avatarUrl} />
        </div>
        <div>Username: {user.name}</div>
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
      </div>
    </div>
  );
}

export default MyProfile;
