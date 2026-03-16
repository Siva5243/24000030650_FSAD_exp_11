import { useState } from 'react';
import Dashboard from './components/Dashboard';
import LocalUserList from './components/LocalUserList';
import UserList from './components/UserList';
import FakePostList from './components/FakePostList';
import './App.css';

const COMPONENTS = {
  dashboard: 'dashboard',
  localUsers: 'localUsers',
  usersAPI: 'usersAPI',
  fakePosts: 'fakePosts',
};

function App() {
  const [active, setActive] = useState(COMPONENTS.dashboard);

  const renderActive = () => {
    switch (active) {
      case COMPONENTS.localUsers:
        return <LocalUserList />;
      case COMPONENTS.usersAPI:
        return <UserList />;
      case COMPONENTS.fakePosts:
        return <FakePostList />;
      default:
        return <Dashboard openPage={setActive} />;
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">FSAD Skill 11</p>
          <h1>React API Integration Demo</h1>
          <p className="subtitle">Fetch local JSON, public API, and fake API with navigation</p>
        </div>
        <button className="home-btn" onClick={() => setActive(COMPONENTS.dashboard)}>
          Home
        </button>
      </header>
      <main className="app-main">{renderActive()}</main>
    </div>
  );
}

export default App;
