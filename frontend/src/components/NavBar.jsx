import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LogoutIcon, MediSlotMark } from './Icons.jsx';

export default function NavBar() {
  const { user, token, role, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Link (not <a href>) keeps navigation client-side; aria-current marks the active route
  const NavLink = ({ to, children }) => (
    <Link to={to} className="tb-nav-link" aria-current={pathname === to ? 'page' : undefined}>{children}</Link>
  );

  return (
    <header className="tb-topbar">
      <div className="tb-topbar-inner">
        <Link to="/" className="tb-brand" aria-label="MediSlot home">
          <MediSlotMark />
          <span>MediSlot</span>
        </Link>
        {token ? (
          <nav className="tb-nav" aria-label="Main">
            <NavLink to="/book">Book Appointment</NavLink>
            <NavLink to="/my-appointments">My Appointments</NavLink>
            {role === 'doctor' && <NavLink to="/doctor">Doctor Panel</NavLink>}
            <span className="tb-user">
              <span className="tb-user-avatar" aria-hidden="true">{(user?.name || '?').charAt(0).toUpperCase()}</span>
              <span className="tb-user-text">{user?.name}<small>{role}</small></span>
            </span>
            <button type="button" className="tb-btn tb-btn-ghost-dark" onClick={handleLogout}>
              <LogoutIcon size={16} /> Logout
            </button>
          </nav>
        ) : (
          <nav className="tb-nav" aria-label="Main">
            <NavLink to="/">Login</NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}
