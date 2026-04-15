import { useState } from "react";
import "../styles/adminProfile.css";

function AdminProfile() {

  const [profile, setProfile] = useState({
    name: "Kishore",
    email: "admin@scopera.com",
    phone: "+91 9876543210",
    role: "Super Admin",
    department: "Management",
    location: "India"
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: ""
  });

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-wrapper">

      {/* HEADER SECTION */}
      <div className="profile-banner">
        <div className="profile-avatar">
          {profile.name.charAt(0)}
        </div>

        <div className="profile-info">
          <h2>{profile.name}</h2>
          <p>{profile.role} • {profile.department}</p>
          <span className="status-badge">Active</span>
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className="profile-content">

        {/* LEFT SIDE */}
        <div className="profile-card modern">

          <h3>Personal Information</h3>

          <div className="input-grid">

            <div className="input-box">
              <label>Full Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
              />
            </div>

            <div className="input-box">
              <label>Email Address</label>
              <input
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
              />
            </div>

            <div className="input-box">
              <label>Phone</label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
              />
            </div>

            <div className="input-box">
              <label>Location</label>
              <input
                name="location"
                value={profile.location}
                onChange={handleProfileChange}
              />
            </div>

          </div>

          <button className="primary-btn">
            Save Changes
          </button>

        </div>

        {/* RIGHT SIDE */}
        <div className="profile-card modern">

          <h3>Security Settings</h3>

          <div className="input-box">
            <label>Current Password</label>
            <input
              type="password"
              name="current"
              value={passwords.current}
              onChange={handlePasswordChange}
            />
          </div>

          <div className="input-box">
            <label>New Password</label>
            <input
              type="password"
              name="newPass"
              value={passwords.newPass}
              onChange={handlePasswordChange}
            />
          </div>

          <div className="input-box">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={passwords.confirm}
              onChange={handlePasswordChange}
            />
          </div>

          <button className="danger-btn">
            Update Password
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminProfile;