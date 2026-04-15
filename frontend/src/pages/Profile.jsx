import { useEffect, useState } from "react";
import { getProfile, updateProfile, uploadAvatar } from "../api/api";
import "../styles/profile.css";

function Profile() {

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    avatar: "",
  });

  /* LOAD PROFILE */
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      setUser(data);

      localStorage.setItem("avatar", data.avatar || "");
      window.dispatchEvent(new Event("profileUpdated"));
    } catch {
      console.log("Failed to load profile");
    }
  };

  /* INPUT CHANGE */
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  /* IMAGE UPLOAD */
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const data = await uploadAvatar(file);

      const updatedUser = { ...user, avatar: data.avatar };
      setUser(updatedUser);

      localStorage.setItem("avatar", data.avatar);
      window.dispatchEvent(new Event("profileUpdated"));
    } catch {
      alert("Image upload failed");
    }
  };

  /* SAVE PROFILE */
  const saveProfile = async () => {
    try {
      await updateProfile(user);

      localStorage.setItem("username", user.firstName || "");
      localStorage.setItem("avatar", user.avatar || "");

      window.dispatchEvent(new Event("profileUpdated"));

      alert("Profile Updated ✅");
    } catch {
      alert("Failed to update profile");
    }
  };

  return (
    <div className="profile-page">

      <div className="profile-container">
        <h2>My Profile</h2>

        {/* AVATAR */}
        <div className="avatar-wrapper">
          <img
            src={
              user.avatar
                ? `http://localhost:5000${user.avatar}`
                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            className="avatar-preview"
          />

          <label className="avatar-upload-btn">
            📷
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>
        </div>

        {/* FORM */}
        <input
          name="firstName"
          placeholder="First Name"
          value={user.firstName}
          onChange={handleChange}
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={user.lastName}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={user.phone}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Full Address"
          value={user.address}
          onChange={handleChange}
        />

        <button onClick={saveProfile}>Save Changes</button>
      </div>

    </div>
  );
}

export default Profile;
