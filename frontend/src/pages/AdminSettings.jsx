import { useState } from "react";
import "../styles/adminSettings.css";

function AdminSettings() {

  const [siteName, setSiteName] = useState("Scopera");
  const [adminEmail, setAdminEmail] = useState("admin@scopera.com");
  const [maintenance, setMaintenance] = useState(false);

  const saveSettings = () => {
    alert("Settings Saved Successfully!");
  };

  return (
    <div className="settings-container">

      <h1>General Settings</h1>

      <div className="settings-card">

        <div className="form-group">
          <label>Site Name</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Admin Email</label>
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
        </div>

        <div className="form-group toggle-group">
          <label>Maintenance Mode</label>
          <input
            type="checkbox"
            checked={maintenance}
            onChange={() => setMaintenance(!maintenance)}
          />
        </div>

        <button onClick={saveSettings}>
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default AdminSettings;