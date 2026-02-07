import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faRightFromBracket, faShieldHalved, faGear } from '@fortawesome/free-solid-svg-icons';
import './Header.css';

export default function Header({ username, onLogout, onOpenSettings }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <FontAwesomeIcon icon={faShieldHalved} className="header-icon" />
          Document Verifier
        </h1>
        <div className="header-actions">
          <div className="user-info">
            <FontAwesomeIcon icon={faUser} className="icon-muted" />
            <span className="username">{username}</span>
          </div>
          <button onClick={onOpenSettings} className="settings-btn">
            <FontAwesomeIcon icon={faGear} />
            <span>Settings</span>
          </button>
          <button onClick={onLogout} className="logout-btn">
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
