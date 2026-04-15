import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import "../styles/adminCustomers.css";

function AdminCustomers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/users",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setUsers(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadUsers();
  }, []);

  /* ===== FILTERED USERS ===== */
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const getFullName = (user) => {
    if (user.firstName?.trim()) {
      return `${user.firstName} ${user.lastName}`;
    }
    return user.email.split("@")[0];
  };

  return (
    <div className="customers-container">

      {/* HEADER */}
      <div className="customers-header">
        <div>
          <h1>Customers</h1>
          <p className="subtitle">
            Manage and monitor all registered users
          </p>
        </div>

        <input
          type="text"
          placeholder="Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* STATS */}
      <div className="customer-stats">
        <div className="stat-card">
          <h2>{users.length}</h2>
          <p>Total Customers</p>
        </div>

        <div className="stat-card">
          <h2>{users.filter(u => u.role === "admin").length}</h2>
          <p>Admins</p>
        </div>

        <div className="stat-card">
          <h2>{users.filter(u => u.role === "user").length}</h2>
          <p>Users</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="customers-table-wrapper">

        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(user => (
              <tr key={user._id}>
                <td className="customer-cell">
                  <div className="avatar">
                    {getFullName(user).charAt(0).toUpperCase()}
                  </div>
                  <span>{getFullName(user)}</span>
                </td>

                <td>{user.email}</td>

                <td>
                  <span className={`role-badge ${user.role}`}>
                    {user.role}
                  </span>
                </td>

                <td>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default AdminCustomers;