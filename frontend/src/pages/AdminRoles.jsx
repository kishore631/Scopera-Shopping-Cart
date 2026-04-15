import { useState } from "react";
import "../styles/adminRoles.css";

const availablePermissions = [
  "Manage Products",
  "Manage Orders",
  "Manage Users",
  "View Analytics",
  "Manage Coupons",
  "Manage Promotions",
  "Manage Reviews",
  "System Settings"
];

function AdminRoles() {

  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Super Admin",
      active: true,
      permissions: availablePermissions
    },
    {
      id: 2,
      name: "Manager",
      active: true,
      permissions: [
        "Manage Products",
        "Manage Orders",
        "View Analytics"
      ]
    }
  ]);

  const [newRoleName, setNewRoleName] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const togglePermission = (permission) => {
    setSelectedPermissions(prev =>
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  const createRole = () => {
    if (!newRoleName) return;

    const newRole = {
      id: Date.now(),
      name: newRoleName,
      active: true,
      permissions: selectedPermissions
    };

    setRoles([...roles, newRole]);
    setNewRoleName("");
    setSelectedPermissions([]);
  };

  const toggleRoleStatus = (id) => {
    setRoles(
      roles.map(role =>
        role.id === id
          ? { ...role, active: !role.active }
          : role
      )
    );
  };

  const deleteRole = (id) => {
    setRoles(roles.filter(role => role.id !== id));
  };

  return (
    <div className="roles-container">

      <h1>Roles & Permissions</h1>

      {/* ===== CREATE ROLE SECTION ===== */}

      <div className="roles-card">

        <h3>Create New Role</h3>

        <input
          type="text"
          placeholder="Role Name"
          value={newRoleName}
          onChange={(e) => setNewRoleName(e.target.value)}
        />

        <div className="permission-grid">
          {availablePermissions.map(permission => (
            <label key={permission}>
              <input
                type="checkbox"
                checked={selectedPermissions.includes(permission)}
                onChange={() => togglePermission(permission)}
              />
              {permission}
            </label>
          ))}
        </div>

        <button onClick={createRole}>
          Create Role
        </button>

      </div>

      {/* ===== ROLES TABLE ===== */}

      <div className="roles-table-wrapper">

        <table className="roles-table">

          <thead>
            <tr>
              <th>Role Name</th>
              <th>Permissions</th>
              <th>Status</th>
              <th>Toggle</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {roles.map(role => (
              <tr key={role.id}>
                <td>{role.name}</td>

                <td>
                  <div className="permission-tags">
                    {role.permissions.map(p => (
                      <span key={p} className="tag">
                        {p}
                      </span>
                    ))}
                  </div>
                </td>

                <td>
                  <span className={role.active ? "badge green" : "badge red"}>
                    {role.active ? "Active" : "Disabled"}
                  </span>
                </td>

                <td>
                  <button
                    className="toggle-btn"
                    onClick={() => toggleRoleStatus(role.id)}
                  >
                    {role.active ? "Disable" : "Enable"}
                  </button>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteRole(role.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminRoles;