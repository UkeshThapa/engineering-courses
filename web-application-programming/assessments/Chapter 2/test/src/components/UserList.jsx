import React from 'react';
import useFetch from './hooks/useFetch'; // Import the hook
import './UserList.css'; // Assuming you have some CSS

const UserList = () => {
  // 1. CALL THE HOOK
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  // 2. RENDER: LOADING STATE
  if (loading) {
    return (
      <div className="status-container">
        <div className="spinner"></div>
        <p>Loading user data...</p>
      </div>
    );
  }

  // 3. RENDER: ERROR STATE
  if (error) {
    return (
      <div className="status-container error">
        <h3>⚠️ Error Occurred</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  // 4. RENDER: SUCCESS STATE (Display Data)
  return (
    <div className="user-list-container">
      <h2>User Directory</h2>
      
      <div className="card-grid">
        {users && users.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>
            <p className="role">Role: Student</p>
            <p className="email">📧 {user.email}</p>
            <p className="website">🌐 {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;