import { useEffect, useState } from 'react';
import axios from 'axios';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const loadPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('https://dummyjson.com/posts');
      setPosts(response.data.posts || []);
    } catch (err) {
      setError(err.message || 'Could not load fake API posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const filtered = posts.filter((post) => {
    if (filter === 'all') return true;
    return String(post.userId) === filter;
  });

  const availableUserIds = [...new Set(posts.map((p) => p.userId))].sort((a, b) => a - b);

  return (
    <div className="card">
      <h2>Fake API Posts (DummyJSON + Axios)</h2>
      <div className="row">
        <button className="btn" onClick={loadPosts}>Refresh</button>
      </div>
      <div className="dropdown">
        <label htmlFor="userFilter">Filter by userId:</label>{' '}
        <select id="userFilter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All users</option>
          {availableUserIds.map((id) => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
      </div>

      {loading && <p className="loading">Loading fake API posts...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filtered.length === 0 && <p>No posts for this filter.</p>}

      {filtered.map((post) => (
        <div className="list-item" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p><strong>UserId:</strong> {post.userId}</p>
        </div>
      ))}
    </div>
  );
};

export default FakePostList;
