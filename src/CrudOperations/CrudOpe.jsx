import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './CrudOpe.css';

const CrudOpe = () => {
  const location = useLocation();
  const initialUser = location.state?.user;

  const generateId = () => {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  };

  // Ensure all users from localStorage have IDs
  const [users, setUsers] = useState(() => {
    const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = savedUsers.map(user =>
      user.id ? user : { ...user, id: generateId() }
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers)); // Save updated ones back
    return updatedUsers;
  });

  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({ email: '', password: '' });

  // Add user if coming from login and not a duplicate
  useEffect(() => {
    if (initialUser) {
      setUsers(prev => {
        const exists = prev.some(u => u.email === initialUser.email);
        if (!exists) {
          const newUser = { id: generateId(), ...initialUser };
          return [...prev, newUser];
        }
        return prev;
      });
    }
  }, [initialUser]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleEdit = (user, index) => {
    setFormData({ email: user.email, password: user.password });
    setEditIndex(index);
  };

  const handleUpdate = () => {
    const updatedUsers = [...users];
    updatedUsers[editIndex] = { ...updatedUsers[editIndex], ...formData };
    setUsers(updatedUsers);
    setEditIndex(null);
    setFormData({ email: '', password: '' });
  };

  return (
    <div className="crud-container">
      <h2>CRUD Operations</h2>

      {editIndex !== null && (
        <div className="form">
          <input
            type="email"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            placeholder="Email"
          />
          <input
            type="password"
            value={formData.password}
            onChange={e => setFormData({ ...formData, password: e.target.value })}
            placeholder="Password"
          />
          <button onClick={handleUpdate}>Update</button>
          <button onClick={() => {
            setEditIndex(null);
            setFormData({ email: '', password: '' });
          }}>Cancel</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No users found.</td></tr>
          ) : (
            users.map((user, index) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>
                  <button onClick={() => alert(JSON.stringify(user, null, 2))}>Read</button>
                  <button onClick={() => handleEdit(user, index)}>Update</button>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CrudOpe;
