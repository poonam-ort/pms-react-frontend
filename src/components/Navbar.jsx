import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div>
        <Link to="/projects">Projects</Link>
      </div>
      <div>
        <span style={{ marginRight: '1rem' }}>
          {user?.name} ({user?.role})
        </span>
        <button type="button" className="btn btn-secondary" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
