import React, { useState } from "react";
import axios from "axios";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);
    setUsers([]);

    axios
      .get("https://reqres.in/api/users")
      .then((response) => {
        const fetchedUsers = response.data.data;
        setUsers(fetchedUsers);
        if (fetchedUsers.length === 0) {
          setError("No users found.");
        }
      })
      .catch(() => setError("Failed to fetch users."))
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: "1rem" }}>
      <button className="btn" onClick={fetchUsers}>
        Get User List
      </button>

      {loading && <p>Loading users...</p>}

      {error && !loading && <p>{error}</p>}

      {!loading && users.length > 0 && (
        <table border="1" cellPadding="10" style={{ marginTop: "1rem", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Avatar</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map(({ id, first_name, last_name, email, avatar }) => (
              <tr key={id}>
                <td>
                  <img
                    src={avatar}
                    alt={`${first_name} ${last_name}`}
                    width="50"
                    height="50"
                    style={{ borderRadius: "50%" }}
                  />
                </td>
                <td>{first_name}</td>
                <td>{last_name}</td>
                <td>{email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserList;
