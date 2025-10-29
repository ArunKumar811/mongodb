import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", age: "" });
  const [userBtn, setUserBtn] = useState("Add Contact");
  const [userVariant, setUserVariant] = useState({ bool: true, id: "" });

  const BASE_URL = "http://localhost:3000/api";
  const getUsers = `${BASE_URL}/users`;
  const postUser = `${BASE_URL}/addUser`;

  const fetchUsers = async () => {
    try {
      const response = await axios.get(getUsers);
      setUsers(response.data.reverse());
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (userVariant.bool) {
      try {
        const emailExists = users.some((user) => user.email === newUser.email);
        if (emailExists) {
          alert("Email already exists. Please use a different email.");
        } else if (newUser.name && newUser.email && newUser.age) {
          const response = await axios.post(postUser, newUser);
          setUsers([response.data, ...users]);
          setNewUser({ name: "", email: "", age: "" });
        } else {
          alert("Please fill in all fields");
        }
      } catch (error) {
        console.error("Error adding user:", error);
      }
      setUserBtn("Add Contact");
    } else {
      const getUser = `${BASE_URL}/users/${userVariant.id.toString()}`;
      try {
        await axios.put(getUser, newUser);
        fetchUsers();
        setNewUser({ name: "", email: "", age: "" });
        setUserVariant({ bool: true, id: "" });
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  const handleDeleteUser = async (id) => {
    const getUser = `${BASE_URL}/users/${id}`;
    try {
      await axios.delete(getUser);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error.message);
    }
  };

  const handleUpdateUser = (id) => {
    const findUser = users.find((user) => user._id === id);
    setNewUser({ name: findUser.name, email: findUser.email, age: findUser.age });
    setUserBtn("Update Contact");
    setUserVariant({ bool: false, id });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", backgroundColor: "#f0f4f8" }}>
      <div style={{ marginBottom: "30px", backgroundColor: "#4caf50", color: "#fff", padding: "20px", borderRadius: "10px" }}>
        <h1>Contact Manager App</h1>
        <form onSubmit={handleAddUser} style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
          <input
            type="text"
            placeholder="Name"
            autoComplete="off"
            name="name"
            value={newUser.name}
            onChange={handleInputChange}
            style={{ padding: "5px", flex: 1, borderRadius: "5px", border: "1px solid #ccc" }}
          />
          <input
            type="email"
            placeholder="Email"
            autoComplete="off"
            name="email"
            value={newUser.email}
            onChange={handleInputChange}
            style={{ padding: "5px", flex: 1, borderRadius: "5px", border: "1px solid #ccc" }}
          />
          <input
            type="number"
            placeholder="Age"
            autoComplete="off"
            name="age"
            value={newUser.age}
            onChange={handleInputChange}
            style={{ padding: "5px", width: "80px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
          <button type="submit" style={{ padding: "5px 15px", backgroundColor: "#2196f3", color: "#fff", border: "none", borderRadius: "5px" }}>
            {userBtn}
          </button>
        </form>
      </div>

      <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px" }}>
        <h3 style={{ color: "#333" }}>Manage Contacts</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#2196f3", color: "#fff" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>#</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Age</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, key) => (
              <tr key={key} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{user._id}</td>
                <td style={{ padding: "10px" }}>{user.name}</td>
                <td style={{ padding: "10px" }}>{user.email}</td>
                <td style={{ padding: "10px" }}>{user.age} Years</td>
                <td style={{ padding: "10px" }}>
                  <button
                    style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#ffc107", border: "none", borderRadius: "5px", color: "#fff" }}
                    onClick={() => handleUpdateUser(user._id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ padding: "5px 10px", backgroundColor: "#f44336", border: "none", borderRadius: "5px", color: "#fff" }}
                    onClick={() => handleDeleteUser(user._id)}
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
};

export default App;
