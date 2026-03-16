const Dashboard = ({ openPage }) => {
  return (
    <div className="card">
      <h2>Dashboard / Home</h2>
      <p>Choose one of the links below to load data from local JSON, JSONPlaceholder API, or fake API posts with Axios.</p>
      <div className="row">
        <button className="btn" onClick={() => openPage('localUsers')}>Local Users</button>
        <button className="btn" onClick={() => openPage('usersAPI')}>Users API</button>
        <button className="btn" onClick={() => openPage('fakePosts')}>Fake API Posts</button>
      </div>
    </div>
  );
};

export default Dashboard;
