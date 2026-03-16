import { useEffect, useState } from 'react';

const LocalUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch('/users.json');
        if (!response.ok) throw new Error('Failed to load local users.');
        const data = await response.json();
        setUsers(data.users || []);
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="card">
      <h2>Local Users (users.json)</h2>
      {loading && <p className="loading">Loading local users...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && users.length === 0 && <p>No users found.</p>}
      {users.map((user) => (
        <div className="list-item" key={user.id}>
          <h3>{user.name}</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      ))}
    </div>
  );
};

export default LocalUserList;
